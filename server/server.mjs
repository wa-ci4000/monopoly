/* ------------------------------------------------------------------ *
 * Server für geschlossene Online-Ligen (Mathe-Monopoly).
 * Keine externen Abhängigkeiten: nur Node.js (>= 22).
 *
 * Start:  node server/server.mjs            (Port 8787, Datei server/data/db.json)
 * Env:    PORT, DATA_FILE, BASE_PATH (z. B. /monopoly, wenn der Proxy den Pfad nicht kürzt)
 *
 * Prinzip "geschlossen": Eine Liga ist nur für Mitglieder sichtbar. Beitritt geht
 * nur mit dem Einladungscode des Besitzers und nur, solange die Liga noch nicht läuft.
 * ------------------------------------------------------------------ */
import http from 'node:http';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import { closeSync, existsSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, writeSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createPvpRoutes } from './pvp.mjs';

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const GAME_MINUTES = [10, 15, 20, 25];
const QUESTION_SECONDS = [30, 45, 60, 90];
const MAX_BODY = 64 * 1024;

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/** Kreisverfahren, identisch zur App (src/engine/league.ts). */
export function roundRobin(ids, doubleRound) {
  const list = [...ids];
  if (list.length % 2 === 1) list.push('__bye__');
  const n = list.length;
  const rounds = [];
  const rot = [...list];
  for (let r = 0; r < n - 1; r++) {
    for (let i = 0; i < n / 2; i++) {
      const a = rot[i];
      const b = rot[n - 1 - i];
      if (a === '__bye__' || b === '__bye__') continue;
      const flip = (r + i) % 2 === 0;
      rounds.push({ round: r + 1, home: flip ? a : b, away: flip ? b : a });
    }
    const last = rot.pop();
    rot.splice(1, 0, last);
  }
  if (!doubleRound) return rounds;
  const off = n - 1;
  return [...rounds, ...rounds.map((m) => ({ round: m.round + off, home: m.away, away: m.home }))];
}

function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  return { salt, hash: scryptSync(password, salt, 64).toString('hex') };
}
function checkPassword(password, user) {
  const { hash } = hashPassword(password, user.salt);
  return timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(user.hash, 'hex'));
}

function newCode() {
  let c = '';
  for (let i = 0; i < 6; i++) c += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  return c;
}

function load(file) {
  if (file && existsSync(file)) {
    // Eine beschädigte Datei wird NICHT stillschweigend überschrieben: der Server startet nicht.
    try {
      return JSON.parse(readFileSync(file, 'utf8'));
    } catch (e) {
      throw new Error(`Datendatei ${file} ist beschädigt und wurde nicht verändert: ${e.message}`);
    }
  }
  return { users: [], sessions: {}, leagues: [] };
}

/** Erzeugt den Server. `dataFile` ist optional (null = nur im Speicher, für Tests). */
export function createApp({ dataFile = null, basePath = '', now = () => Date.now() } = {}) {
  const prefix = basePath.replace(/\/$/, '');
  const db = load(dataFile);
  // Atomar speichern: erst in eine temporäre Datei schreiben, auf die Platte bringen und
  // dann umbenennen. Bricht der Prozess dazwischen ab, bleibt der letzte vollständige Stand erhalten.
  const persist = () => {
    if (!dataFile) return;
    mkdirSync(dirname(dataFile), { recursive: true });
    const tmp = `${dataFile}.tmp`;
    const fd = openSync(tmp, 'w', 0o600);
    try {
      writeSync(fd, JSON.stringify(db));
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    renameSync(tmp, dataFile);
  };

  const userOf = (token) => {
    const id = token && db.sessions[token];
    return id ? db.users.find((u) => u.id === id) : null;
  };
  const requireUser = (req) => {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    const user = userOf(token);
    if (!user) throw new HttpError(401, 'Bitte anmelden.');
    return user;
  };
  const leagueFor = (id) => {
    const l = db.leagues.find((x) => x.id === id);
    if (!l) throw new HttpError(404, 'Liga nicht gefunden.');
    return l;
  };
  const memberOf = (league, userId) => {
    // Geschlossene Liga: Nicht-Mitglieder erfahren nicht, dass es sie gibt.
    if (!league.members.some((m) => m.id === userId)) throw new HttpError(404, 'Liga nicht gefunden.');
  };
  const view = (l, userId) => ({
    id: l.id,
    name: l.name,
    status: l.status,
    ownerId: l.ownerId,
    isOwner: l.ownerId === userId,
    code: l.ownerId === userId ? l.code : undefined,
    gameMinutes: l.gameMinutes,
    questionSeconds: l.questionSeconds,
    doubleRound: l.doubleRound,
    themen: l.themen,
    createdAt: l.createdAt,
    players: l.members.map((m) => ({ id: m.id, name: m.name })),
    matches: l.matches,
  });

  const routes = [
    ['POST', /^\/api\/register$/, async (_m, body) => {
      // Leerzeichen wie im Client bereinigen, damit gleiche Namen erkannt werden
      const name = String(body.name || '').trim().replace(/\s+/g, ' ');
      const password = String(body.password || '');
      if (name.length < 2 || name.length > 16) throw new HttpError(400, 'Name: 2 bis 16 Zeichen.');
      if (!/^[\p{L}\p{N} .'-]+$/u.test(name)) throw new HttpError(400, 'Im Namen sind nur Buchstaben, Zahlen, Leerzeichen, Punkt, Bindestrich und Apostroph erlaubt.');
      if (password.length < 6) throw new HttpError(400, 'Passwort: mindestens 6 Zeichen.');
      if (db.users.some((u) => u.name.toLowerCase() === name.toLowerCase())) throw new HttpError(409, 'Dieser Name ist schon vergeben.');
      const { salt, hash } = hashPassword(password);
      const user = { id: randomUUID(), name, salt, hash, createdAt: new Date().toISOString() };
      db.users.push(user);
      const token = randomBytes(24).toString('hex');
      db.sessions[token] = user.id;
      persist();
      return [201, { token, user: { id: user.id, name: user.name } }];
    }],
    ['POST', /^\/api\/login$/, async (_m, body) => {
      const user = db.users.find((u) => u.name.toLowerCase() === String(body.name || '').trim().toLowerCase());
      if (!user || !checkPassword(String(body.password || ''), user)) throw new HttpError(401, 'Name oder Passwort falsch.');
      const token = randomBytes(24).toString('hex');
      db.sessions[token] = user.id;
      persist();
      return [200, { token, user: { id: user.id, name: user.name } }];
    }],
    ['POST', /^\/api\/logout$/, async (req) => {
      const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
      delete db.sessions[token];
      persist();
      return [200, { ok: true }];
    }],
    ['GET', /^\/api\/leagues$/, async (req) => {
      const user = requireUser(req);
      const mine = db.leagues.filter((l) => l.members.some((m) => m.id === user.id));
      return [200, { leagues: mine.map((l) => view(l, user.id)) }];
    }],
    ['POST', /^\/api\/leagues$/, async (req, body) => {
      const user = requireUser(req);
      const name = String(body.name || '').trim();
      if (name.length < 1 || name.length > 40) throw new HttpError(400, 'Liganame: 1 bis 40 Zeichen.');
      if (!GAME_MINUTES.includes(Number(body.gameMinutes))) throw new HttpError(400, 'Spielzeit: 10, 15, 20 oder 25 Minuten.');
      if (!QUESTION_SECONDS.includes(Number(body.questionSeconds))) throw new HttpError(400, 'Zeit pro Aufgabe: 30, 45, 60 oder 90 Sekunden.');
      const themen = Array.isArray(body.themen) ? body.themen.map(String) : [];
      if (themen.length === 0) throw new HttpError(400, 'Mindestens ein Thema wählen.');
      let code;
      do code = newCode(); while (db.leagues.some((l) => l.code === code));
      const league = {
        id: randomUUID(), name, code, ownerId: user.id, status: 'anmeldung',
        gameMinutes: Number(body.gameMinutes), questionSeconds: Number(body.questionSeconds),
        doubleRound: !!body.doubleRound, themen, createdAt: new Date().toISOString(),
        members: [{ id: user.id, name: user.name }], matches: [],
      };
      db.leagues.push(league);
      persist();
      return [201, { league: view(league, user.id) }];
    }],
    ['POST', /^\/api\/leagues\/join$/, async (req, body) => {
      const user = requireUser(req);
      const code = String(body.code || '').trim().toUpperCase();
      const league = db.leagues.find((l) => l.code === code);
      if (!league) throw new HttpError(404, 'Code unbekannt.');
      if (!league.members.some((m) => m.id === user.id)) {
        if (league.status !== 'anmeldung') throw new HttpError(409, 'Die Liga hat schon begonnen.');
        league.members.push({ id: user.id, name: user.name });
        persist();
      }
      return [200, { league: view(league, user.id) }];
    }],
    ['GET', /^\/api\/leagues\/([^/]+)$/, async (req, _b, [id]) => {
      const user = requireUser(req);
      const league = leagueFor(id);
      memberOf(league, user.id);
      return [200, { league: view(league, user.id) }];
    }],
    ['POST', /^\/api\/leagues\/([^/]+)\/start$/, async (req, _b, [id]) => {
      const user = requireUser(req);
      const league = leagueFor(id);
      memberOf(league, user.id);
      if (league.ownerId !== user.id) throw new HttpError(403, 'Nur der Besitzer startet die Liga.');
      if (league.status !== 'anmeldung') throw new HttpError(409, 'Die Liga läuft bereits.');
      if (league.members.length < 2) throw new HttpError(400, 'Mindestens 2 Mitglieder nötig.');
      league.matches = roundRobin(league.members.map((m) => m.id), league.doubleRound).map((m, i) => ({
        id: `m${i + 1}`, round: m.round, home: m.home, away: m.away, result: null,
      }));
      league.status = 'laufend';
      persist();
      return [200, { league: view(league, user.id) }];
    }],
    ['POST', /^\/api\/leagues\/([^/]+)\/members\/([^/]+)\/remove$/, async (req, _b, [id, uid]) => {
      const user = requireUser(req);
      const league = leagueFor(id);
      memberOf(league, user.id);
      if (league.ownerId !== user.id) throw new HttpError(403, 'Nur der Besitzer entfernt Mitglieder.');
      if (league.status !== 'anmeldung') throw new HttpError(409, 'Nach dem Start können keine Mitglieder mehr entfernt werden.');
      if (uid === user.id) throw new HttpError(400, 'Der Besitzer kann nicht entfernt werden.');
      league.members = league.members.filter((m) => m.id !== uid);
      persist();
      return [200, { league: view(league, user.id) }];
    }],
    ['POST', /^\/api\/leagues\/([^/]+)\/leave$/, async (req, _b, [id]) => {
      const user = requireUser(req);
      const league = leagueFor(id);
      memberOf(league, user.id);
      if (league.ownerId === user.id) throw new HttpError(400, 'Der Besitzer kann die Liga nicht verlassen.');
      if (league.status !== 'anmeldung') throw new HttpError(409, 'Die Liga läuft bereits.');
      league.members = league.members.filter((m) => m.id !== user.id);
      persist();
      return [200, { ok: true }];
    }],
    ['POST', /^\/api\/leagues\/([^/]+)\/matches\/([^/]+)\/result$/, async (req, body, [id, mid]) => {
      const user = requireUser(req);
      const league = leagueFor(id);
      memberOf(league, user.id);
      const match = league.matches.find((m) => m.id === mid);
      if (!match) throw new HttpError(404, 'Spiel nicht gefunden.');
      if (match.result && league.ownerId !== user.id) throw new HttpError(409, 'Ergebnis ist schon eingetragen.');
      const lives = {};
      for (const pid of [match.home, match.away]) {
        const v = Number(body.lives?.[pid]);
        if (!Number.isInteger(v) || v < 0 || v > 99) throw new HttpError(400, 'Leben: ganze Zahl von 0 bis 99.');
        lives[pid] = v;
      }
      const stat = (src, pid) => {
        const v = Number(src?.[pid] ?? 0);
        return Number.isInteger(v) && v >= 0 ? v : 0;
      };
      match.result = {
        lives,
        correct: { [match.home]: stat(body.correct, match.home), [match.away]: stat(body.correct, match.away) },
        wrong: { [match.home]: stat(body.wrong, match.home), [match.away]: stat(body.wrong, match.away) },
        playedAt: new Date().toISOString(),
        reportedBy: user.id,
      };
      if (league.status === 'anmeldung') league.status = 'laufend';
      persist();
      return [200, { league: view(league, user.id) }];
    }],
  ];

  routes.push(...createPvpRoutes({ db, persist, requireUser, HttpError, now }));

  function readBody(req) {
    return new Promise((resolve, reject) => {
      let size = 0;
      const chunks = [];
      req.on('data', (c) => {
        size += c.length;
        if (size > MAX_BODY) {
          reject(new HttpError(413, 'Anfrage zu groß.'));
          req.destroy();
        } else chunks.push(c);
      });
      req.on('end', () => {
        try {
          resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {});
        } catch {
          reject(new HttpError(400, 'Ungültige Daten.'));
        }
      });
      req.on('error', reject);
    });
  }

  const server = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    const send = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data));
    };
    if (req.method === 'OPTIONS') return send(204, {});
    let path = new URL(req.url, 'http://local').pathname;
    // Falls der Proxy den Präfix (z. B. /monopoly) nicht entfernt, hier abschneiden
    if (prefix && (path === prefix || path.startsWith(prefix + '/'))) path = path.slice(prefix.length) || '/';
    try {
      for (const [method, re, fn] of routes) {
        if (method !== req.method) continue;
        const m = path.match(re);
        if (!m) continue;
        const body = req.method === 'POST' ? await readBody(req) : {};
        const [status, data] = await fn(req, body, m.slice(1).map(decodeURIComponent));
        return send(status, data);
      }
      throw new HttpError(404, 'Nicht gefunden.');
    } catch (e) {
      if (e instanceof HttpError) return send(e.status, { error: e.message });
      console.error(e);
      return send(500, { error: 'Serverfehler.' });
    }
  });
  return { server, db };
}

// Direktstart: node server/server.mjs
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT || 8787);
  const dataFile = process.env.DATA_FILE || fileURLToPath(new URL('./data/db.json', import.meta.url));
  const basePath = process.env.BASE_PATH || '';
  createApp({ dataFile, basePath }).server.listen(port, () => console.log(`Mathe-Monopoly Liga-Server auf Port ${port}`));
}

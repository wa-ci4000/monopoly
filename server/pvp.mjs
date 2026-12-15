/* ------------------------------------------------------------------ *
 * PvP-Spiele auf dem Server: Lobby, Einladungen, Züge, Zeitlimits,
 * Pausen und Verlassen. Der Server führt den Spielstand; die Geräte
 * fragen ihn ab und schicken nur Absichten.
 * ------------------------------------------------------------------ */
import { reduce, initialState, winnersOf, checkNumeric, checkTerm, tierOf, nextAufgabe, aufgabeById, ring } from './engine/rules.mjs';

const COLORS = ['#ff4fa3', '#22d3ee', '#7c4dff', '#2ee07a'];
const ROLL_MS = 15000;
const MOVE_MS = 1500;
const PAUSE_MINUTES = [1, 2, 5, 10];
const PAUSE_COUNTDOWN_MS = 3000;

export function createPvpRoutes({ db, persist, requireUser, HttpError, now }) {
  db.matches ??= [];

  const matchFor = (id) => {
    const m = db.matches.find((x) => x.id === id);
    if (!m) throw new HttpError(404, 'Spiel nicht gefunden.');
    return m;
  };
  const isSeat = (m, uid) => m.seats.some((s) => s.userId === uid);
  const isInvitee = (m, uid) => m.invites.some((i) => i.userId === uid && i.status === 'pending');
  const seatIndex = (m, uid) => m.seats.findIndex((s) => s.userId === uid);
  const requireSeat = (m, uid) => {
    if (!isSeat(m, uid)) throw new HttpError(404, 'Spiel nicht gefunden.');
  };

  /** Dauer je Phase, in der eine Zeit läuft (null = keine Zeitbegrenzung). */
  function durationOf(m, phase) {
    if (phase.k === 'await_roll') return ROLL_MS;
    if (phase.k === 'question') return m.questionMs;
    return null;
  }

  /** Bringt den Spielstand bis zum aktuellen Zeitpunkt: Bewegungen, Zeitlimits, Ende, Pausen. */
  function advance(m, t) {
    if (m.status !== 'running') return;
    if (m.pause) {
      if (t < m.pause.resumeAt) return;
      // Pause vorbei: die Spielzeit läuft um die Pausendauer weiter, Zeitlimits starten neu
      m.engine.endsAt += m.pause.resumeAt - m.pause.start;
      m.pause = null;
      m.deadlineKey = null;
    }
    for (let guard = 0; guard < 20; guard++) {
      const s = m.engine;
      if (s.phase.k === 'over') return finish(m);
      if (t >= s.endsAt) {
        m.engine = reduce(s, { type: 'tick', now: t });
        return finish(m);
      }
      const ph = s.phase;
      if (ph.k === 'moving') {
        if (m.movingUntil == null) m.movingUntil = t + MOVE_MS;
        if (t < m.movingUntil) return;
        m.movingUntil = null;
        m.engine = reduce(s, { type: 'arrive' });
        continue;
      }
      if (ph.k === 'question' && ph.q.aufgabeId == null) {
        // Aufgabe für das Feld bestimmen (Reihenfolge im Katalog), ohne Würfel
        const idx = ring.findIndex((f) => f.id === ph.q.townId);
        const id = nextAufgabe(tierOf(idx) ?? 1, s.themen, s.used);
        m.engine = reduce(reduce(s, { type: 'setCands', cands: [id] }), { type: 'setDie', value: 1 });
        continue;
      }
      // Zeitlimit für Würfeln oder Aufgabe
      const key = `${s.turn}:${ph.k}:${ph.k === 'question' ? ph.q.answered + ':' + ph.q.aufgabeId : ''}`;
      if (m.deadlineKey !== key) {
        m.deadlineKey = key;
        const dur = durationOf(m, ph);
        m.deadline = dur == null ? null : t + dur;
      }
      if (m.deadline != null && t >= m.deadline && (ph.k === 'await_roll' || ph.k === 'question')) {
        m.engine = reduce(s, { type: 'timeout' });
        continue;
      }
      return;
    }
  }

  function finish(m) {
    if (m.status === 'over') return;
    m.status = 'over';
    const winners = m.engine ? m.engine.winnerIds : [];
    m.result = {
      reason: 'Zeit abgelaufen oder Spielende',
      winnerIds: winners.map((i) => m.seats[i].userId),
      lives: m.seats.map((s, i) => ({ userId: s.userId, name: s.name, lives: m.engine ? m.engine.players[i].lives : 0 })),
    };
  }

  function view(m, uid, t) {
    const seat = seatIndex(m, uid);
    return {
      id: m.id,
      status: m.status,
      hostId: m.hostId,
      maxPlayers: m.maxPlayers,
      questionMs: m.questionMs,
      seats: m.seats.map((s) => ({ userId: s.userId, name: s.name })),
      invites: m.invites.map((i) => ({ userId: i.userId, name: i.name, status: i.status })),
      engine: m.engine,
      deadline: m.deadline ?? null,
      pause: m.pause ? { until: m.pause.until, resumeAt: m.pause.resumeAt, minutes: m.pause.minutes, start: m.pause.start } : null,
      pauseRequest: m.pauseRequest ? { id: m.pauseRequest.id, from: m.pauseRequest.from, minutes: m.pauseRequest.minutes, pending: m.pauseRequest.pending, accepted: m.pauseRequest.accepted } : null,
      result: m.result,
      you: seat >= 0 ? seat : null,
      serverNow: t,
    };
  }

  const routes = [
    // Spieler suchen (für Einladungen)
    ['GET', /^\/api\/users$/, async (req) => {
      const user = requireUser(req);
      const q = new URL(req.url, 'http://x').searchParams.get('q') || '';
      const needle = q.trim().toLowerCase();
      const list = db.users
        .filter((u) => u.id !== user.id && (needle === '' || u.name.toLowerCase().includes(needle)))
        .slice(0, 10)
        .map((u) => ({ id: u.id, name: u.name }));
      return [200, { users: list }];
    }],

    // Neues Spiel in der Lobby
    ['POST', /^\/api\/pvp\/matches$/, async (req, body) => {
      const user = requireUser(req);
      const maxPlayers = Number(body.maxPlayers);
      if (![2, 3, 4].includes(maxPlayers)) throw new HttpError(400, 'Spieleranzahl: 2 bis 4.');
      const minutes = Number(body.minutes);
      if (![10, 15, 20, 25].includes(minutes)) throw new HttpError(400, 'Spielzeit: 10, 15, 20 oder 25 Minuten.');
      const questionSec = Number(body.questionSec ?? 60);
      if (![30, 45, 60].includes(questionSec)) throw new HttpError(400, 'Zeit pro Aufgabe: 30, 45 oder 60 Sekunden.');
      const themen = Array.isArray(body.themen) && body.themen.length ? body.themen.map(String) : null;
      const m = {
        id: `pvp-${Date.now()}-${Math.floor(Math.random() * 1e6)}`,
        hostId: user.id,
        status: 'lobby',
        maxPlayers,
        durationMs: minutes * 60000,
        questionMs: questionSec * 1000,
        themen,
        seats: [{ userId: user.id, name: user.name }],
        invites: [],
        engine: null,
        deadline: null,
        deadlineKey: null,
        movingUntil: null,
        pause: null,
        pauseRequest: null,
        result: null,
        createdAt: new Date(now()).toISOString(),
      };
      db.matches.push(m);
      persist();
      return [201, { match: view(m, user.id, now()) }];
    }],

    // Meine Spiele (Lobby, laufend, Einladungen)
    ['GET', /^\/api\/pvp\/matches$/, async (req) => {
      const user = requireUser(req);
      const t = now();
      const mine = db.matches.filter((m) => isSeat(m, user.id) || isInvitee(m, user.id));
      mine.forEach((m) => advance(m, t));
      return [200, { matches: mine.map((m) => view(m, user.id, t)) }];
    }],

    // Einzelnes Spiel
    ['GET', /^\/api\/pvp\/matches\/([^/]+)$/, async (req, _b, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      if (!isSeat(m, user.id) && !isInvitee(m, user.id)) throw new HttpError(404, 'Spiel nicht gefunden.');
      const t = now();
      const before = JSON.stringify(m);
      advance(m, t);
      if (JSON.stringify(m) !== before) persist();
      return [200, { match: view(m, user.id, t) }];
    }],

    // Einladung an Spieler (nur Lobby, nur Gastgeber)
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/invite$/, async (req, body, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      requireSeat(m, user.id);
      if (m.hostId !== user.id) throw new HttpError(403, 'Nur der Gastgeber lädt ein.');
      if (m.status !== 'lobby') throw new HttpError(409, 'Das Spiel läuft schon.');
      for (const uid of Array.isArray(body.userIds) ? body.userIds : []) {
        const target = db.users.find((u) => u.id === uid);
        if (!target || target.id === user.id) continue;
        if (isSeat(m, uid) || isInvitee(m, uid)) continue;
        if (m.seats.length + m.invites.filter((i) => i.status === 'pending').length >= m.maxPlayers) {
          throw new HttpError(409, 'Das Spiel ist schon voll eingeladen.');
        }
        m.invites.push({ userId: target.id, name: target.name, status: 'pending' });
      }
      persist();
      return [200, { match: view(m, user.id, now()) }];
    }],

    // Einladung annehmen oder ablehnen
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/respond$/, async (req, body, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      const inv = m.invites.find((i) => i.userId === user.id && i.status === 'pending');
      if (!inv) throw new HttpError(404, 'Keine offene Einladung.');
      if (m.status !== 'lobby') throw new HttpError(409, 'Das Spiel läuft schon.');
      if (body.accept) {
        if (m.seats.length >= m.maxPlayers) throw new HttpError(409, 'Das Spiel ist schon voll.');
        m.seats.push({ userId: user.id, name: user.name });
        inv.status = 'accepted';
      } else {
        inv.status = 'declined';
      }
      persist();
      return [200, { match: view(m, user.id, now()) }];
    }],

    // Spiel starten (Gastgeber, mindestens zwei Spieler)
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/start$/, async (req, _b, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      requireSeat(m, user.id);
      if (m.hostId !== user.id) throw new HttpError(403, 'Nur der Gastgeber startet das Spiel.');
      if (m.status !== 'lobby') throw new HttpError(409, 'Das Spiel läuft schon.');
      if (m.seats.length < 2) throw new HttpError(400, 'Mindestens zwei Spieler nötig.');
      const t = now();
      m.engine = reduce(initialState(), {
        type: 'start',
        players: m.seats.map((s, i) => ({ name: s.name, color: COLORS[i], ai: false })),
        durationMs: m.durationMs,
        questionMs: m.questionMs,
        now: t,
        themen: m.themen,
      });
      m.status = 'running';
      m.deadlineKey = null;
      advance(m, t);
      persist();
      return [200, { match: view(m, user.id, t) }];
    }],

    // Spielzug: nur der Spieler am Zug darf handeln. Würfel und Ereignisse wirft der Server.
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/action$/, async (req, body, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      requireSeat(m, user.id);
      const t = now();
      advance(m, t);
      if (m.status !== 'running') throw new HttpError(409, 'Das Spiel läuft nicht.');
      if (m.pause) throw new HttpError(409, 'Das Spiel ist pausiert.');
      const s = m.engine;
      const seat = seatIndex(m, user.id);
      if (s.current !== seat) throw new HttpError(403, 'Du bist nicht am Zug.');
      const ph = s.phase;
      switch (body.type) {
        case 'roll':
          if (ph.k !== 'await_roll') throw new HttpError(409, 'Jetzt wird nicht gewürfelt.');
          m.engine = reduce(s, { type: 'roll', value: 1 + Math.floor(Math.random() * 6) });
          break;
        case 'chooseBuy':
          if (ph.k !== 'ask_buy') throw new HttpError(409, 'Jetzt gibt es keine Kaufentscheidung.');
          m.engine = reduce(s, { type: 'chooseBuy', accept: !!body.accept });
          break;
        case 'answer': {
          if (ph.k !== 'question' || ph.q.aufgabeId == null) throw new HttpError(409, 'Jetzt ist keine Aufgabe offen.');
          const a = aufgabeById(ph.q.aufgabeId);
          const text = String(body.text ?? '');
          const ok = a.typ === 'term' ? checkTerm(text, a.antwort) : checkNumeric(text, a.antwort);
          m.engine = reduce(s, { type: 'answer', result: ok ? 'correct' : 'wrong' });
          break;
        }
        case 'eventDraw':
          if (ph.k !== 'event_draw') throw new HttpError(409, 'Jetzt gibt es kein Ereignis.');
          m.engine = reduce(s, { type: 'eventDraw', die12: 1 + Math.floor(Math.random() * 12) });
          break;
        case 'applyEvent':
          if (ph.k !== 'event') throw new HttpError(409, 'Jetzt gibt es kein Ereignis.');
          m.engine = reduce(s, { type: 'applyEvent' });
          break;
        default:
          throw new HttpError(400, 'Unbekannte Aktion.');
      }
      advance(m, t);
      if (m.status === 'over') finish(m);
      persist();
      return [200, { match: view(m, user.id, t) }];
    }],

    // Pause anfragen: alle anderen Spieler müssen zustimmen
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/pause-request$/, async (req, body, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      requireSeat(m, user.id);
      const t = now();
      advance(m, t);
      if (m.status !== 'running') throw new HttpError(409, 'Das Spiel läuft nicht.');
      if (m.pause || m.pauseRequest) throw new HttpError(409, 'Es gibt schon eine Pause oder Anfrage.');
      const minutes = Number(body.minutes);
      if (!PAUSE_MINUTES.includes(minutes)) throw new HttpError(400, 'Pause: 1, 2, 5 oder 10 Minuten.');
      const pending = m.seats.filter((s) => s.userId !== user.id).map((s) => s.userId);
      m.pauseRequest = { id: `pr-${t}-${Math.floor(Math.random() * 1e6)}`, from: user.id, minutes, pending, accepted: [] };
      persist();
      return [200, { match: view(m, user.id, t) }];
    }],

    // Pause beantworten
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/pause-respond$/, async (req, body, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      requireSeat(m, user.id);
      const t = now();
      const r = m.pauseRequest;
      if (!r || !r.pending.includes(user.id)) throw new HttpError(404, 'Keine offene Pausenanfrage.');
      if (!body.accept) {
        m.pauseRequest = null;
      } else {
        r.accepted.push(user.id);
        r.pending = r.pending.filter((u) => u !== user.id);
        if (r.pending.length === 0 && r.accepted.length > 0) {
          m.pause = { start: t, until: t + r.minutes * 60000, resumeAt: t + r.minutes * 60000 + PAUSE_COUNTDOWN_MS, minutes: r.minutes };
          m.pauseRequest = null;
        }
      }
      persist();
      return [200, { match: view(m, user.id, t) }];
    }],

    // Verlassen: in der Lobby frei; während des Spiels wird es mit Sieg für die Gegner gewertet
    ['POST', /^\/api\/pvp\/matches\/([^/]+)\/leave$/, async (req, _b, [id]) => {
      const user = requireUser(req);
      const m = matchFor(id);
      requireSeat(m, user.id);
      const t = now();
      if (m.status === 'lobby') {
        if (m.hostId === user.id) {
          m.status = 'over';
          m.result = { reason: 'Der Gastgeber hat die Lobby verlassen.', winnerIds: [], lives: [] };
        } else {
          m.seats = m.seats.filter((s) => s.userId !== user.id);
        }
      } else if (m.status === 'running') {
        advance(m, t);
        const seat = seatIndex(m, user.id);
        m.engine = reduce(m.engine, { type: 'leave', player: seat });
        m.pause = null;
        m.pauseRequest = null;
        if (m.engine.phase.k === 'over') {
          finish(m);
          // Zwei Spieler: der Verbleibende gewinnt 3:0. Bei mehr Spielern gewinnt, wer am Ende noch übrig ist.
          const twoPlayers = m.seats.length === 2;
          m.result.reason = twoPlayers
            ? `${user.name} hat das Spiel verlassen. Gewertet als 3:0 für den Gegner.`
            : `${user.name} hat das Spiel verlassen.`;
          if (twoPlayers) {
            m.result.lives = m.result.lives.map((x) => (x.userId === m.result.winnerIds[0] ? { ...x, lives: 3 } : x));
          }
        } else {
          m.deadlineKey = null;
          advance(m, t);
        }
      }
      persist();
      return [200, { ok: true }];
    }],
  ];
  return routes;
}

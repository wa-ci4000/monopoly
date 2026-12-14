import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp, roundRobin } from './server.mjs';

async function start() {
  const { server } = createApp();
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (method, path, body, token) => {
    const res = await fetch(base + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, data: await res.json() };
  };
  return { server, call };
}

test('Round-Robin: jeder gegen jeden genau einmal, Hin- und Rückrunde', () => {
  const m = roundRobin(['a', 'b', 'c', 'd'], false);
  assert.equal(m.length, 6);
  assert.equal(new Set(m.map((x) => [x.home, x.away].sort().join('-'))).size, 6);
  assert.equal(roundRobin(['a', 'b', 'c', 'd'], true).length, 12);
});

test('geschlossene Liga: Anmeldung, Einladungscode, Mitgliedschaft, Start, Ergebnis', async () => {
  const { server, call } = await start();
  try {
    const anna = (await call('POST', '/api/register', { name: 'Anna', password: 'geheim123' })).data;
    const ben = (await call('POST', '/api/register', { name: 'Ben', password: 'geheim123' })).data;
    const clara = (await call('POST', '/api/register', { name: 'Clara', password: 'geheim123' })).data;

    // Namen und Passwörter
    assert.equal((await call('POST', '/api/register', { name: 'anna', password: 'xxxxxx' })).status, 409);
    assert.equal((await call('POST', '/api/register', { name: 'Dora', password: '123' })).status, 400);
    assert.equal((await call('POST', '/api/login', { name: 'Ben', password: 'falsch' })).status, 401);
    assert.equal((await call('POST', '/api/login', { name: 'Ben', password: 'geheim123' })).status, 200);

    // Liga anlegen
    const created = await call('POST', '/api/leagues', { name: 'Klasse 7b', gameMinutes: 15, questionSeconds: 60, doubleRound: false, themen: ['Winkel'] }, anna.token);
    assert.equal(created.status, 201);
    const lg = created.data.league;
    assert.equal(lg.isOwner, true);
    assert.match(lg.code, /^[A-Z2-9]{6}$/);

    // Ohne Code keine Sicht
    assert.equal((await call('GET', `/api/leagues/${lg.id}`, null, ben.token)).status, 404);
    assert.equal((await call('GET', '/api/leagues', null, ben.token)).data.leagues.length, 0);

    // Beitritt mit Code
    assert.equal((await call('POST', '/api/leagues/join', { code: 'FALSCH1' }, ben.token)).status, 404);
    const joined = await call('POST', '/api/leagues/join', { code: lg.code.toLowerCase() }, ben.token);
    assert.equal(joined.status, 200);
    assert.equal(joined.data.league.code, undefined, 'Code nur für Besitzer sichtbar');
    await call('POST', '/api/leagues/join', { code: lg.code }, clara.token);

    // Nur Besitzer startet, mindestens 2 Mitglieder
    assert.equal((await call('POST', `/api/leagues/${lg.id}/start`, null, ben.token)).status, 403);
    const started = await call('POST', `/api/leagues/${lg.id}/start`, null, anna.token);
    assert.equal(started.status, 200);
    assert.equal(started.data.league.matches.length, 3);
    assert.equal(started.data.league.status, 'laufend');

    // Nach dem Start kein Beitritt mehr
    const dora = (await call('POST', '/api/register', { name: 'Dora', password: 'geheim123' })).data;
    assert.equal((await call('POST', '/api/leagues/join', { code: lg.code }, dora.token)).status, 409);

    // Ergebnis eintragen (Mitglied), Zweitmeldung nur Besitzer
    const m1 = started.data.league.matches[0];
    const lives = { [m1.home]: 4, [m1.away]: 1 };
    const res = await call('POST', `/api/leagues/${lg.id}/matches/${m1.id}/result`, { lives, correct: { [m1.home]: 7 }, wrong: {} }, ben.token);
    assert.equal(res.status, 200);
    const stored = res.data.league.matches[0].result;
    assert.deepEqual(stored.lives, lives);
    assert.equal(stored.correct[m1.home], 7);
    assert.equal((await call('POST', `/api/leagues/${lg.id}/matches/${m1.id}/result`, { lives: { [m1.home]: 0, [m1.away]: 0 } }, clara.token)).status, 409);

    // Ungültige Leben
    const m2 = started.data.league.matches[1];
    assert.equal((await call('POST', `/api/leagues/${lg.id}/matches/${m2.id}/result`, { lives: { [m2.home]: -1, [m2.away]: 2 } }, clara.token)).status, 400);

    // Dora ist kein Mitglied: sieht nichts und kann nichts eintragen
    assert.equal((await call('POST', `/api/leagues/${lg.id}/matches/${m2.id}/result`, { lives: { [m2.home]: 1, [m2.away]: 1 } }, dora.token)).status, 404);

    // Mitgliederliste sichtbar für alle Mitglieder
    const detail = await call('GET', `/api/leagues/${lg.id}`, null, clara.token);
    assert.equal(detail.data.league.players.length, 3);
    assert.equal(detail.data.league.code, undefined);
  } finally {
    server.close();
  }
});

test('Mitglieder vor dem Start entfernen und verlassen', async () => {
  const { server, call } = await start();
  try {
    const owner = (await call('POST', '/api/register', { name: 'Owner', password: 'geheim123' })).data;
    const a = (await call('POST', '/api/register', { name: 'Anton', password: 'geheim123' })).data;
    const b = (await call('POST', '/api/register', { name: 'Berta', password: 'geheim123' })).data;
    const lg = (await call('POST', '/api/leagues', { name: 'L', gameMinutes: 10, questionSeconds: 30, themen: ['x'] }, owner.token)).data.league;
    await call('POST', '/api/leagues/join', { code: lg.code }, a.token);
    await call('POST', '/api/leagues/join', { code: lg.code }, b.token);
    assert.equal((await call('POST', `/api/leagues/${lg.id}/leave`, null, a.token)).status, 200);
    const withoutA = (await call('GET', `/api/leagues/${lg.id}`, null, owner.token)).data.league;
    assert.equal(withoutA.players.length, 2);
    assert.equal((await call('POST', `/api/leagues/${lg.id}/members/${b.user.id}/remove`, null, owner.token)).status, 200);
    assert.equal((await call('POST', `/api/leagues/${lg.id}/leave`, null, owner.token)).status, 400);
  } finally {
    server.close();
  }
});

test('ungültige Liga-Einstellungen werden abgelehnt', async () => {
  const { server, call } = await start();
  try {
    const o = (await call('POST', '/api/register', { name: 'Olaf', password: 'geheim123' })).data;
    assert.equal((await call('POST', '/api/leagues', { name: 'X', gameMinutes: 40, questionSeconds: 60, themen: ['x'] }, o.token)).status, 400);
    assert.equal((await call('POST', '/api/leagues', { name: 'X', gameMinutes: 15, questionSeconds: 61, themen: ['x'] }, o.token)).status, 400);
    assert.equal((await call('POST', '/api/leagues', { name: 'X', gameMinutes: 15, questionSeconds: 60, themen: [] }, o.token)).status, 400);
    assert.equal((await call('GET', '/api/leagues')).status, 401);
  } finally {
    server.close();
  }
});

test('Pfad-Präfix (/monopoly) wird akzeptiert, mit und ohne Proxy-Kürzung', async () => {
  const { server } = createApp({ basePath: '/monopoly' });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const body = JSON.stringify({ name: 'Pfad', password: 'geheim123' });
    const headers = { 'Content-Type': 'application/json' };
    assert.equal((await fetch(`${base}/monopoly/api/register`, { method: 'POST', headers, body })).status, 201);
    assert.equal((await fetch(`${base}/api/login`, { method: 'POST', headers, body })).status, 200);
    assert.equal((await fetch(`${base}/monopoly/api/leagues`)).status, 401);
  } finally {
    server.close();
  }
});

test('Datei wird atomar gespeichert und bleibt nach Neustart lesbar', async () => {
  const { mkdtempSync, readFileSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const dir = mkdtempSync(join(tmpdir(), 'mm-'));
  const file = join(dir, 'ligen.json');
  const first = createApp({ dataFile: file });
  await new Promise((r) => first.server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${first.server.address().port}`;
  const post = (path, body, token) => fetch(base + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(body),
  }).then(async (r) => ({ status: r.status, data: await r.json() }));
  const reg = await post('/api/register', { name: 'Speicher', password: 'geheim123' });
  await post('/api/leagues', { name: 'Dauerhaft', gameMinutes: 10, questionSeconds: 30, themen: ['x'] }, reg.data.token);
  first.server.close();
  assert.equal(existsSync(file + '.tmp'), false, 'keine temporäre Datei zurückgelassen');
  // Neustart: Daten sind noch da
  const second = createApp({ dataFile: file });
  await new Promise((r) => second.server.listen(0, '127.0.0.1', r));
  const base2 = `http://127.0.0.1:${second.server.address().port}`;
  const list = await fetch(base2 + '/api/leagues', { headers: { Authorization: `Bearer ${reg.data.token}` } });
  const body = await list.json();
  second.server.close();
  assert.equal(body.leagues.length, 1);
  assert.equal(body.leagues[0].name, 'Dauerhaft');
  assert.equal(JSON.parse(readFileSync(file, 'utf8')).users.length, 1);
});

test('beschädigte Datendatei verhindert den Start statt Daten zu löschen', async () => {
  const { mkdtempSync, writeFileSync, readFileSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const dir = mkdtempSync(join(tmpdir(), 'mm-'));
  const file = join(dir, 'ligen.json');
  writeFileSync(file, '{"users": [kaputt');
  assert.throws(() => createApp({ dataFile: file }), /beschädigt/);
  assert.equal(readFileSync(file, 'utf8'), '{"users": [kaputt');
});

test('Name: Zeichen- und Doppelungsregeln', async () => {
  const { server, call } = await start();
  try {
    assert.equal((await call('POST', '/api/register', { name: 'Max<b>', password: 'geheim123' })).status, 400);
    assert.equal((await call('POST', '/api/register', { name: 'Lena Maier', password: 'geheim123' })).status, 201);
    // gleicher Name, andere Schreibweise: Doppelung
    assert.equal((await call('POST', '/api/register', { name: 'lena  maier', password: 'anderes1' })).status, 409);
  } finally {
    server.close();
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './server.mjs';

/* Testumgebung mit festem Zeitpunkt (Millisekunden), den der Test selbst weiterschaltet. */
function setup() {
  let t = 1_000_000;
  const clock = { now: () => t, advance: (ms) => { t += ms; } };
  const { server } = createApp({ now: clock.now });
  const ready = new Promise((r) => server.listen(0, '127.0.0.1', r));
  let base;
  const call = async (method, path, body, token) => {
    const res = await fetch(base + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
    return { status: res.status, data: await res.json() };
  };
  const open = async () => {
    await ready;
    base = `http://127.0.0.1:${server.address().port}`;
  };
  return { server, clock, call, open };
}

async function users(call, names) {
  const out = {};
  for (const n of names) {
    const r = await call('POST', '/api/register', { name: n, password: 'geheim123' });
    out[n] = { token: r.data.token, id: r.data.user.id };
  }
  return out;
}

async function startedMatch(env, u, { maxPlayers = 2 } = {}) {
  const created = await env.call('POST', '/api/pvp/matches', { maxPlayers, minutes: 10, questionSec: 60 }, u.Anna.token);
  const id = created.data.match.id;
  await env.call('POST', `/api/pvp/matches/${id}/invite`, { userIds: [u.Ben.id] }, u.Anna.token);
  await env.call('POST', `/api/pvp/matches/${id}/respond`, { accept: true }, u.Ben.token);
  const started = await env.call('POST', `/api/pvp/matches/${id}/start`, null, u.Anna.token);
  return { id, match: started.data.match };
}

test('Lobby: Einladung, Annahme, Start', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben', 'Clara']);
    const created = await env.call('POST', '/api/pvp/matches', { maxPlayers: 2, minutes: 10, questionSec: 60 }, u.Anna.token);
    assert.equal(created.status, 201);
    const id = created.data.match.id;
    // Suche nach Namen
    const found = await env.call('GET', '/api/users?q=ben', null, u.Anna.token);
    assert.deepEqual(found.data.users.map((x) => x.name), ['Ben']);
    // Einladung: Ben sieht sie, Clara nicht
    await env.call('POST', `/api/pvp/matches/${id}/invite`, { userIds: [u.Ben.id] }, u.Anna.token);
    const benMatches = await env.call('GET', '/api/pvp/matches', null, u.Ben.token);
    assert.equal(benMatches.data.matches.length, 1);
    const claraMatches = await env.call('GET', '/api/pvp/matches', null, u.Clara.token);
    assert.equal(claraMatches.data.matches.length, 0);
    // Clara kann das Spiel nicht einsehen
    assert.equal((await env.call('GET', `/api/pvp/matches/${id}`, null, u.Clara.token)).status, 404);
    // Ablehnen: Ben bleibt außen
    await env.call('POST', `/api/pvp/matches/${id}/respond`, { accept: false }, u.Ben.token);
    assert.equal((await env.call('POST', `/api/pvp/matches/${id}/start`, null, u.Anna.token)).status, 400);
    // Erneut einladen und annehmen
    await env.call('POST', `/api/pvp/matches/${id}/invite`, { userIds: [u.Ben.id] }, u.Anna.token);
    // Nach einer Ablehnung kann der Gastgeber neu einladen; dann ist die Einladung wieder offen
    const again = await env.call('POST', `/api/pvp/matches/${id}/respond`, { accept: true }, u.Ben.token);
    assert.equal(again.status, 200, 'neue Einladung ist offen');
    assert.equal((await env.call('POST', `/api/pvp/matches/${id}/start`, null, u.Anna.token)).status, 200);
  } finally {
    env.server.close();
  }
});

test('Zugrecht: nur der Spieler am Zug darf handeln', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const { id } = await startedMatch(env, u);
    const benTry = await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'roll' }, u.Ben.token);
    assert.equal(benTry.status, 403);
    const annaRoll = await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'roll' }, u.Anna.token);
    assert.equal(annaRoll.status, 200);
    assert.ok(annaRoll.data.match.engine.phase.k !== 'await_roll', 'gewürfelt');
  } finally {
    env.server.close();
  }
});

test('Würfelzeit 15 Sekunden: bei Ablauf ist der Gegner am Zug', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const { id, match } = await startedMatch(env, u);
    assert.equal(match.engine.current, 0);
    assert.equal(match.deadline, env.clock.now() + 15000);
    env.clock.advance(15001);
    const after = await env.call('GET', `/api/pvp/matches/${id}`, null, u.Ben.token);
    assert.equal(after.data.match.engine.current, 1, 'Ben ist am Zug');
    assert.equal(after.data.match.engine.players[0].lives, 3, 'keine Leben verloren');
  } finally {
    env.server.close();
  }
});

test('Zeit für Aufgabe: bei Ablauf ist der Gegner am Zug', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const { id } = await startedMatch(env, u);
    // Würfeln, bis Anna eine Aufgabe bekommt (Kaufentscheidung oder Aufgabe)
    let view = null;
    for (let i = 0; i < 40; i++) {
      const r = await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'roll' }, u.Anna.token);
      if (r.status !== 200) break;
      env.clock.advance(2000);
      const g = await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token);
      view = g.data.match;
      const ph = view.engine.phase.k;
      if (ph === 'ask_buy') {
        await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'chooseBuy', accept: true }, u.Anna.token);
        env.clock.advance(2000);
      }
      const now = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
      if (now.engine.phase.k === 'question') { view = now; break; }
      if (now.engine.current !== 0) { view = now; break; }
    }
    if (view.engine.phase.k === 'question') {
      // Die Frist startet, sobald die Aufgabe erscheint: 60 Sekunden ab dann
      assert.ok(view.deadline > env.clock.now(), 'Frist läuft noch');
      assert.ok(view.deadline - 60000 <= env.clock.now(), 'Frist höchstens 60 Sekunden');
      env.clock.advance(view.deadline - env.clock.now() + 1);
      const after = await env.call('GET', `/api/pvp/matches/${id}`, null, u.Ben.token);
      assert.equal(after.data.match.engine.current, 1, 'nach Zeitablauf ist Ben am Zug');
      assert.equal(after.data.match.engine.players[0].lives, 3, 'keine Leben verloren');
    }
  } finally {
    env.server.close();
  }
});

test('richtige und falsche Antwort wird auf dem Server geprüft', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const { id } = await startedMatch(env, u);
    for (let i = 0; i < 60; i++) {
      const g = await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token);
      const m = g.data.match;
      if (m.engine.current !== 0) break;
      const ph = m.engine.phase;
      if (ph.k === 'await_roll') await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'roll' }, u.Anna.token);
      else if (ph.k === 'ask_buy') await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'chooseBuy', accept: false }, u.Anna.token);
      else if (ph.k === 'event_draw') await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'eventDraw' }, u.Anna.token);
      else if (ph.k === 'event') await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'applyEvent' }, u.Anna.token);
      else if (ph.k === 'question') {
        // Eine offensichtlich falsche Antwort: der Server bewertet, nicht das Gerät
        const r = await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'answer', text: 'das-ist-keine-zahl' }, u.Anna.token);
        assert.equal(r.status, 200);
        assert.equal(r.data.match.engine.players[0].wrong >= 1 || r.data.match.engine.current !== 0, true);
        break;
      } else env.clock.advance(2000);
      env.clock.advance(2000);
    }
  } finally {
    env.server.close();
  }
});

test('Pause: Anfrage, Zustimmung, Countdown, danach geht es weiter', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const { id } = await startedMatch(env, u);
    const req = await env.call('POST', `/api/pvp/matches/${id}/pause-request`, { minutes: 2 }, u.Anna.token);
    assert.equal(req.status, 200);
    assert.ok(req.data.match.pauseRequest);
    // Ben stimmt zu: Pause beginnt
    await env.call('POST', `/api/pvp/matches/${id}/pause-respond`, { accept: true }, u.Ben.token);
    let g = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.ok(g.pause, 'Pause läuft');
    // Während der Pause keine Züge
    assert.equal((await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'roll' }, u.Anna.token)).status, 409);
    // Nach der Pause: Countdown, Spiel läuft danach wieder
    env.clock.advance(2 * 60000 + 3000 + 100);
    g = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.equal(g.pause, null, 'Pause vorbei');
    assert.equal((await env.call('POST', `/api/pvp/matches/${id}/action`, { type: 'roll' }, u.Anna.token)).status, 200);
  } finally {
    env.server.close();
  }
});

test('Verlassen während des Spiels: 3:0 für den Gegner', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const { id } = await startedMatch(env, u);
    await env.call('POST', `/api/pvp/matches/${id}/leave`, null, u.Ben.token);
    const g = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.equal(g.status, 'over');
    assert.deepEqual(g.result.winnerIds, [u.Anna.id]);
    const anna = g.result.lives.find((x) => x.userId === u.Anna.id);
    const ben = g.result.lives.find((x) => x.userId === u.Ben.id);
    assert.equal(anna.lives, 3);
    assert.equal(ben.lives, 0);
    assert.match(g.result.reason, /3:0/);
  } finally {
    env.server.close();
  }
});

test('Drei Spieler: wer geht, verliert; das Spiel läuft für die anderen weiter', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben', 'Clara']);
    const created = await env.call('POST', '/api/pvp/matches', { maxPlayers: 3, minutes: 10, questionSec: 60 }, u.Anna.token);
    const id = created.data.match.id;
    await env.call('POST', `/api/pvp/matches/${id}/invite`, { userIds: [u.Ben.id, u.Clara.id] }, u.Anna.token);
    await env.call('POST', `/api/pvp/matches/${id}/respond`, { accept: true }, u.Ben.token);
    await env.call('POST', `/api/pvp/matches/${id}/respond`, { accept: true }, u.Clara.token);
    await env.call('POST', `/api/pvp/matches/${id}/start`, null, u.Anna.token);
    await env.call('POST', `/api/pvp/matches/${id}/leave`, null, u.Ben.token);
    const g = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.equal(g.status, 'running', 'Spiel läuft weiter');
    assert.equal(g.engine.players[1].out, true);
    // Ben wird beim Weiterspielen übersprungen: nach Anna kommt Clara
    for (let i = 0; i < 2; i++) {
      const cur = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match.engine.current;
      assert.notEqual(cur, 1, 'Ben wird übersprungen');
      env.clock.advance(15001);
    }
    // Clara geht ebenfalls: Anna bleibt und gewinnt
    await env.call('POST', `/api/pvp/matches/${id}/leave`, null, u.Clara.token);
    const end = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.equal(end.status, 'over');
    assert.deepEqual(end.result.winnerIds, [u.Anna.id]);
  } finally {
    env.server.close();
  }
});

test('Lobby verlassen ist frei, Gastgeber verlässt die Lobby beendet sie', async () => {
  const env = setup();
  await env.open();
  try {
    const u = await users(env.call, ['Anna', 'Ben']);
    const created = await env.call('POST', '/api/pvp/matches', { maxPlayers: 2, minutes: 10, questionSec: 60 }, u.Anna.token);
    const id = created.data.match.id;
    await env.call('POST', `/api/pvp/matches/${id}/invite`, { userIds: [u.Ben.id] }, u.Anna.token);
    await env.call('POST', `/api/pvp/matches/${id}/respond`, { accept: true }, u.Ben.token);
    await env.call('POST', `/api/pvp/matches/${id}/leave`, null, u.Ben.token);
    const g = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.equal(g.seats.length, 1);
    assert.equal(g.status, 'lobby');
    await env.call('POST', `/api/pvp/matches/${id}/leave`, null, u.Anna.token);
    const closed = (await env.call('GET', `/api/pvp/matches/${id}`, null, u.Anna.token)).data.match;
    assert.equal(closed.status, 'over', 'Lobby ist geschlossen');
  } finally {
    env.server.close();
  }
});

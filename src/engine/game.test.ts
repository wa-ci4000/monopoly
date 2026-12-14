import { describe, it, expect } from 'vitest';
import { reduce, initialState, winnersOf, type GameState, type Action, groupProgress } from './game';
import { ring } from '../data/board';

const idx = (id: string) => ring.findIndex((f) => f.id === id);
const start = (): GameState =>
  reduce(initialState(), { type: 'start', players: [{ name: 'Anna', color: '#e53935' }, { name: 'Ben', color: '#1e88e5' }], durationMs: 60000, questionMs: 30000, now: 0 });
const run = (s: GameState, ...acts: Action[]) => acts.reduce(reduce, s);

describe('Spielstart', () => {
  it('startet mit 3 Leben, am Los und Spieler 1 am Zug', () => {
    const s = start();
    expect(s.players.map((p) => p.lives)).toEqual([3, 3]);
    expect(s.players.map((p) => p.pos)).toEqual([0, 0]);
    expect(s.current).toBe(0);
    expect(s.phase.k).toBe('await_roll');
  });
});

describe('Bewegung und Kauf', () => {
  it('würfeln, ziehen, Kauf anbieten, richtige Antwort = Karte', () => {
    let s = run(start(), { type: 'roll', value: 1 });
    expect(s.phase.k).toBe('moving');
    s = run(s, { type: 'arrive' });
    expect(s.players[0].pos).toBe(1);
    expect(s.phase).toEqual({ k: 'ask_buy', townId: 'zimmern' });
    s = run(s, { type: 'chooseBuy', accept: true });
    expect(s.phase.k).toBe('question');
    s = run(s, { type: 'setDie', value: 2 });
    s = run(s, { type: 'answer', result: 'correct' });
    expect(s.owners['zimmern']).toBe(0);
    expect(s.players[0].cards).toEqual(['zimmern']);
    expect(s.current).toBe(1);
    expect(s.players[0].correct).toBe(1);
  });

  it('falsche Antwort beim Kauf kostet Leben, Ort bleibt frei', () => {
    let s = run(start(), { type: 'roll', value: 1 }, { type: 'arrive' }, { type: 'chooseBuy', accept: true }, { type: 'setDie', value: 1 }, { type: 'answer', result: 'wrong' });
    expect(s.players[0].lives).toBe(2);
    expect(s.owners['zimmern']).toBeNull();
    expect(s.current).toBe(1);
  });

  it('Verzicht auf Kauf beendet den Zug ohne Leben-Verlust', () => {
    const s = run(start(), { type: 'roll', value: 1 }, { type: 'arrive' }, { type: 'chooseBuy', accept: false });
    expect(s.players[0].lives).toBe(3);
    expect(s.current).toBe(1);
  });
});

describe('Miete', () => {
  it('falsche Antwort gibt ein Leben an den Besitzer', () => {
    let s = start();
    s = { ...s, owners: { ...s.owners, zimmern: 1 } };
    s = run(s, { type: 'roll', value: 1 }, { type: 'arrive' });
    expect(s.phase.k).toBe('question');
    s = run(s, { type: 'setDie', value: 4 }, { type: 'answer', result: 'wrong' });
    expect(s.players[0].lives).toBe(2);
    expect(s.players[1].lives).toBe(4);
    expect(s.current).toBe(1);
  });

  it('vollständige Farbgruppe: zwei Fragen', () => {
    let s = start();
    // Orange: zimmern + grossdeinbach gehören Ben
    s = { ...s, owners: { ...s.owners, zimmern: 1, grossdeinbach: 1 } };
    s = run(s, { type: 'roll', value: 1 }, { type: 'arrive' });
    // Ben besitzt die komplette Farbgruppe Orange -> zwei Fragen
    expect(s.phase.k === 'question' && s.phase.q.required).toBe(2);
    expect(groupProgress(s, 1).orange).toEqual({ owned: 2, total: 2 });
  });
});

describe('Los, Gefängnis, Ereignisse', () => {
  it('Überqueren von Los gibt ein Leben', () => {
    let s = { ...start(), players: start().players.map((p, i) => (i === 0 ? { ...p, pos: 20 } : p)) };
    s = run(s, { type: 'roll', value: 3 }, { type: 'arrive' });
    expect(s.players[0].pos).toBe(1);
    expect(s.players[0].lives).toBe(4);
  });

  it('Feld "Gehen Sie ins Gefängnis" schickt ins Gefängnis ohne Leben', () => {
    let s = { ...start(), players: start().players.map((p, i) => (i === 0 ? { ...p, pos: idx('waldstetten') - 1 } : p)) };
    s = { ...s, players: s.players.map((p, i) => (i === 0 ? { ...p, pos: idx('goto-jail') - 1 } : p)) };
    s = run(s, { type: 'roll', value: 1 }, { type: 'arrive' }, { type: 'arrive' });
    expect(s.players[0].pos).toBe(idx('gefaengnis'));
    expect(s.players[0].lives).toBe(3);
    expect(s.current).toBe(1);
  });

  it('Ereignis "Glückstag" gibt ein Leben', () => {
    let s = { ...start(), players: start().players.map((p, i) => (i === 0 ? { ...p, pos: idx('ereignis') - 1 } : p)) };
    s = run(s, { type: 'roll', value: 1 }, { type: 'arrive' });
    expect(s.phase.k).toBe('event_draw');
    s = run(s, { type: 'eventDraw', die12: 6 }, { type: 'applyEvent' });
    expect(s.players[0].lives).toBe(4);
    expect(s.current).toBe(1);
  });

  it('Ereignis "3 Felder zurück"', () => {
    let s = { ...start(), players: start().players.map((p, i) => (i === 0 ? { ...p, pos: idx('zimmern') } : p)) };
    s = run(s, { type: 'roll', value: 1 }, { type: 'arrive' });
    expect(s.phase.k).toBe('event_draw'); // Ereignisfeld erreicht
    s = run(s, { type: 'eventDraw', die12: 1 }, { type: 'applyEvent' }, { type: 'arrive' });
    expect(s.players[0].pos).toBe(21); // von Feld 2 drei Schritte zurück über Los: Feld 21
    expect(s.phase.k).toBe('ask_buy');
  });
});

describe('Zeit und Sieger', () => {
  it('nach Ablauf der Zeit gewinnt, wer die meisten Leben hat', () => {
    let s = run(start(), { type: 'tick', now: 60000 });
    expect(s.phase.k).toBe('over');
    expect(winnersOf(s.players)).toEqual([0, 1]);
    s = { ...start(), players: start().players.map((p, i) => (i === 1 ? { ...p, lives: 5 } : p)) };
    s = run(s, { type: 'finish' });
    expect(s.winnerIds).toEqual([1]);
  });
});

describe('Zeitlimits', () => {
  it('Würfelzeit abgelaufen: Runde ausgesetzt, Gegner am Zug, keine Leben verloren', () => {
    const s = reduce(start(), { type: 'timeout' });
    expect(s.current).toBe(1);
    expect(s.players.map((p) => p.lives)).toEqual([3, 3]);
    expect(s.players[0].pos).toBe(0);
  });

  it('Aufgabe zu spät: Runde ausgesetzt, kein Kauf und keine Miete', () => {
    let s = run(start(), { type: 'roll', value: 1 }, { type: 'arrive' }, { type: 'chooseBuy', accept: true }, { type: 'setDie', value: 1 });
    s = reduce(s, { type: 'timeout' });
    expect(s.owners['zimmern']).toBeNull();
    expect(s.players[0].lives).toBe(3);
    expect(s.current).toBe(1);
  });

  it('während einer Bewegung hat der Zeitablauf keine Wirkung', () => {
    const s = run(start(), { type: 'roll', value: 1 });
    expect(reduce(s, { type: 'timeout' })).toBe(s);
  });
});

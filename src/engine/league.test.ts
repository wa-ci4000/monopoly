import { describe, it, expect } from 'vitest';
import { roundRobin, buildMatches, table, outcome, type League } from './league';

const base = (ids: string[], double = false): League => ({
  id: 'l1', name: 'Test', players: ids.map((id) => ({ id, name: id.toUpperCase() })),
  matches: buildMatches(ids, double), doubleRound: double, gameMinutes: 10, questionSeconds: 60, createdAt: '2026-01-01',
});

describe('Spielplan', () => {
  it('jeder spielt gegen jeden genau einmal (4 Spieler = 6 Spiele)', () => {
    const ids = ['a', 'b', 'c', 'd'];
    const m = roundRobin(ids, false);
    expect(m.length).toBe(6);
    const pairs = new Set(m.map((x) => [x.home, x.away].sort().join('-')));
    expect(pairs.size).toBe(6);
  });
  it('Hin- und Rückrunde verdoppelt die Spiele', () => {
    expect(roundRobin(['a', 'b', 'c', 'd'], true).length).toBe(12);
  });
  it('bei 3 Spielern gibt es 3 Spiele, jeder spielt zweimal', () => {
    const m = roundRobin(['a', 'b', 'c'], false);
    expect(m.length).toBe(3);
    for (const id of ['a', 'b', 'c']) {
      expect(m.filter((x) => x.home === id || x.away === id).length).toBe(2);
    }
  });
  it('gleichzeitige Spiele pro Runde haben keine doppelten Spieler', () => {
    const m = roundRobin(['a', 'b', 'c', 'd', 'e', 'f'], false);
    for (let r = 1; r <= 5; r++) {
      const ids = m.filter((x) => x.round === r).flatMap((x) => [x.home, x.away]);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});

/** Ergebnis über das Spielerpaar setzen, nicht über den Listenindex. */
function setResult(l: League, a: string, b: string, lives: Record<string, number>) {
  const m = l.matches.find((x) => (x.home === a && x.away === b) || (x.home === b && x.away === a));
  if (!m) throw new Error(`kein Spiel ${a}-${b}`);
  m.result = { lives, playedAt: '', correct: {}, wrong: {} };
}

describe('Tabelle', () => {
  it('Sieg 3, Unentschieden 1, Niederlage 0 Punkte', () => {
    const l = base(['a', 'b', 'c']);
    setResult(l, 'a', 'b', { a: 4, b: 1 }); // a gewinnt
    setResult(l, 'a', 'c', { a: 2, c: 2 }); // Unentschieden
    setResult(l, 'b', 'c', { b: 0, c: 3 }); // c gewinnt
    const pts = Object.fromEntries(table(l).map((r) => [r.playerId, r.points]));
    expect(pts).toEqual({ a: 4, b: 0, c: 4 });
  });

  it('Sortierung: Punkte, dann Leben-Differenz', () => {
    const l = base(['a', 'b', 'c']);
    setResult(l, 'a', 'b', { a: 5, b: 0 }); // a +5, b -5 (a gewinnt)
    setResult(l, 'a', 'c', { a: 0, c: 1 }); // c gewinnt, a -1, c +1
    setResult(l, 'b', 'c', { b: 3, c: 1 }); // b gewinnt, b +2, c -2
    const t = table(l);
    const row = (id: string) => t.find((r) => r.playerId === id)!;
    // Punkte: a=3 (1 Sieg, 1 Niederlage), b=3, c=3 -> alle gleich, Differenz entscheidet
    expect(row('a').points).toBe(3);
    expect(row('b').points).toBe(3);
    expect(row('c').points).toBe(3);
    // Differenzen: a +5-1 = +4, c +1-2 = -1, b -5+2 = -3
    expect(t.map((r) => r.playerId)).toEqual(['a', 'c', 'b']);
    expect(row('a').diff).toBe(4);
    expect(row('c').diff).toBe(-1);
    expect(row('b').diff).toBe(-3);
  });

  it('gespielte Spiele und Bilanz stimmen', () => {
    const l = base(['a', 'b']);
    setResult(l, 'a', 'b', { a: 4, b: 2 });
    const r = table(l).find((x) => x.playerId === 'a')!;
    expect([r.played, r.won, r.lost, r.livesFor, r.livesAgainst, r.diff]).toEqual([1, 1, 0, 4, 2, 2]);
  });
});

describe('Ergebnis', () => {
  it('ermittelt Gewinner oder Unentschieden aus Leben', () => {
    expect(outcome({ a: 3, b: 2 }, 'a', 'b')).toBe('home');
    expect(outcome({ a: 1, b: 2 }, 'a', 'b')).toBe('away');
    expect(outcome({ a: 2, b: 2 }, 'a', 'b')).toBe('draw');
  });
});

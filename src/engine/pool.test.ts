import { describe, it, expect } from 'vitest';
import { drawCandidates, nextAufgabe, tierOf } from './pool';
import { spielAufgaben, themen } from '../data/aufgaben';
import { ring } from '../data/board';

const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

describe('Schwierigkeit nach Feld', () => {
  it('vordere Felder Stufe 1, mittlere Stufe 2, hintere Stufe 3', () => {
    const towns = ring.map((f, i) => ({ i, t: f.type })).filter((x) => x.t === 'town');
    expect(towns.length).toBe(17);
    const byTier = (t: number) => towns.filter((x) => tierOf(x.i) === t).length;
    // Stufe 1 umfasst die Felder 1–7 (Ereignisfeld und Gefängnis zählen nicht als Orte)
    expect(byTier(1)).toBe(5);
    expect(byTier(2)).toBe(6);
    expect(byTier(3)).toBe(6);
    expect(tierOf(0)).toBeNull();
  });
  it('jede Stufe hat genug Aufgaben für sechs Kandidaten', () => {
    for (const t of [1, 2, 3] as const) {
      expect(spielAufgaben.filter((a) => a.schwierigkeit === t).length).toBeGreaterThanOrEqual(30);
    }
  });
});

describe('drawCandidates', () => {
  it('bei voller Auswahl: sechs verschiedene Aufgaben der Stufe des Feldes', () => {
    const c = drawCandidates(2, null, [], 6, seeded(5));
    expect(c).toHaveLength(6);
    expect(new Set(c).size).toBe(6);
    for (const id of c) expect(spielAufgaben.find((x) => x.id === id)!.schwierigkeit).toBe(2);
  });

  it('Kandidaten stammen immer aus der Themenauswahl', () => {
    const auswahl = [themen[0].thema, themen[1].thema];
    const c = drawCandidates(2, auswahl, [], 6, seeded(5));
    expect(c).toHaveLength(6);
    for (const id of c) expect(auswahl).toContain(spielAufgaben.find((x) => x.id === id)!.thema);
  });

  it('beantwortete Aufgaben werden nicht wieder gestellt', () => {
    const erste = drawCandidates(1, null, [], 6, seeded(9));
    const zweite = drawCandidates(1, null, erste, 6, seeded(10));
    for (const id of erste) expect(zweite).not.toContain(id);
  });

  it('gleiches Feld zweimal hintereinander liefert nicht immer dieselben Aufgaben', () => {
    const a = drawCandidates(3, null, [], 6, seeded(21)).join();
    const b = drawCandidates(3, null, [], 6, seeded(22)).join();
    expect(a).not.toBe(b);
  });

  it('bei erschöpftem Vorrat gibt es trotzdem Kandidaten', () => {
    const alle = spielAufgaben.filter((a) => a.schwierigkeit === 1).map((a) => a.id);
    const c = drawCandidates(1, null, alle, 6, seeded(3));
    expect(c).toHaveLength(6);
  });

  it('kleine Themenauswahl: trotzdem genau sechs Kandidaten, auch aus Nachbarstufen', () => {
    const kleinstes = themen.reduce((a, b) => (b.anzahl < a.anzahl ? b : a));
    const c = drawCandidates(3, [kleinstes.thema], [], 6, seeded(4));
    expect(c).toHaveLength(6);
  });

  it('unbekannte Themenauswahl wirft einen Fehler', () => {
    expect(() => drawCandidates(1, ['gibt es nicht'], [])).toThrow();
  });
});

describe('nextAufgabe: Aufgaben in Reihenfolge', () => {
  it('erste Frage ist die erste Aufgabe der Stufe, danach die nächste', () => {
    const erste = nextAufgabe(1, null, []);
    expect(spielAufgaben.find((a) => a.id === erste)!.schwierigkeit).toBe(1);
    const zweite = nextAufgabe(1, null, [erste]);
    expect(zweite).not.toBe(erste);
    expect(spielAufgaben.find((a) => a.id === zweite)!.schwierigkeit).toBe(1);
  });
  it('gestellte Aufgaben kommen nicht wieder', () => {
    const used: string[] = [];
    for (let i = 0; i < 5; i++) used.push(nextAufgabe(2, null, used));
    expect(new Set(used).size).toBe(5);
  });
});

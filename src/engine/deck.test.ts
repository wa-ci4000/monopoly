import { describe, it, expect } from 'vitest';
import { buildDeck } from './deck';
import { themen, spielAufgaben, anzahlFuer } from '../data/aufgaben';

// deterministischer Zufall für Tests
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

describe('Themen und Fragenbank', () => {
  it('nur Aufgaben mit eindeutiger Antwort im Spiel', () => {
    expect(spielAufgaben.length).toBeGreaterThan(90);
    expect(spielAufgaben.every((a) => a.typ !== 'begruenden' && a.antwort !== null)).toBe(true);
  });
  it('alle Themen haben mindestens eine Aufgabe', () => {
    expect(themen.every((t) => t.anzahl > 0)).toBe(true);
    expect(anzahlFuer(null)).toBe(spielAufgaben.length);
  });
});

describe('buildDeck', () => {
  const towns = ['a', 'b', 'c'];
  it('jeder Ort bekommt sechs Aufgaben aus den gewählten Themen', () => {
    const auswahl = [themen[0].thema, themen[1].thema];
    const deck = buildDeck(towns, auswahl, seeded(7));
    for (const t of towns) {
      expect(deck[t]).toHaveLength(6);
      for (const id of deck[t]) {
        const a = spielAufgaben.find((x) => x.id === id)!;
        expect(auswahl).toContain(a.thema);
      }
    }
  });
  it('innerhalb eines Ortes keine Doppelten, wenn genug Aufgaben da sind', () => {
    const deck = buildDeck(towns, null, seeded(3));
    for (const t of towns) expect(new Set(deck[t]).size).toBe(6);
  });
  it('kleine Auswahl: Wiederholung ist erlaubt, Fehler nicht', () => {
    const kleinstes = themen.reduce((a, b) => (b.anzahl < a.anzahl ? b : a));
    const deck = buildDeck(towns, [kleinstes.thema], seeded(1));
    expect(deck.a).toHaveLength(6);
    expect(() => buildDeck(towns, ['gibt es nicht'])).toThrow();
  });
});

describe('Themennamen', () => {
  it('Unterthemen sind eindeutig (Auswahl erfolgt über den Namen)', () => {
    const namen = themen.map((t) => t.thema);
    expect(new Set(namen).size).toBe(namen.length);
  });
});

import { describe, it, expect } from 'vitest';
import sammlung from '../../aufgaben/aufgaben.json';
import { checkNumeric, checkTerm } from '../engine/expr';

type Aufgabe = {
  id: string;
  quelle: string;
  leitidee: string;
  thema: string;
  typ: 'rechnen' | 'term' | 'begruenden';
  schwierigkeit: number;
  aufgabe: string;
  formel: string | null;
  antwort: string | null;
  loesungTex: string[];
};

const aufgaben = (sammlung as { aufgaben: Aufgabe[] }).aufgaben;

describe('Aufgabensammlung Klasse 7', () => {
  it("hat 195 Spielaufgaben und 198 insgesamt, IDs eindeutig", () => {
    expect(aufgaben.length).toBe(198);
    expect(new Set(aufgaben.map((a) => a.id)).size).toBe(aufgaben.length);
  });

  it('jede Aufgabe hat Leitidee, Thema, Typ und Lösungstext', () => {
    for (const a of aufgaben) {
      expect(a.leitidee, a.id).toBeTruthy();
      expect(a.thema, a.id).toBeTruthy();
      expect(['rechnen', 'term', 'begruenden']).toContain(a.typ);
      expect(a.loesungTex.length, a.id).toBeGreaterThan(0);
    }
  });

  it('eigene Rechen- und Termaufgaben: Antwort passt zur Rechnung', () => {
    const fehler: string[] = [];
    for (const a of aufgaben.filter((x) => x.quelle === 'eigene Aufgabe' && x.formel && x.antwort)) {
      const ok = a.typ === 'term' ? checkTerm(a.antwort!, a.formel!) : checkNumeric(a.antwort!, a.formel!);
      if (!ok) fehler.push(`${a.id}: ${a.formel} != ${a.antwort}`);
    }
    expect(fehler).toEqual([]);
  });

  it('Begründungsaufgaben haben keine Rechenprüfung, aber eine Musterlösung', () => {
    for (const a of aufgaben.filter((x) => x.typ === 'begruenden')) {
      expect(a.formel, a.id).toBeNull();
    }
  });
});

describe('Kapitel', () => {
  it('jede Aufgabe gehört zu einem der sechs Kapitel', () => {
    const kapitel = ['I. ', 'II. ', 'III. ', 'IV. ', 'V. ', 'VI. '];
    for (const a of aufgaben) {
      expect(kapitel.some((k) => (a as unknown as { kapitel: string }).kapitel.startsWith(k)), a.id).toBe(true);
    }
  });
});

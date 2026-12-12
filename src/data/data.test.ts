import { describe, it, expect } from 'vitest';
import { questions, towns, events, ring } from './board';
import { checkNumeric, checkTerm } from '../engine/expr';

/* Prüft die Datenbasis: jede Aufgabe muss eine zur Formel passende Lösung haben. */
describe('Fragenbank', () => {
  it('hat 17 Orte mit je 6 Fragen und 6 Ereignisse', () => {
    expect(towns.length).toBe(17);
    for (const t of towns) {
      const qs = questions.filter((q) => q.town === t.id);
      expect(qs.map((q) => q.dice).sort()).toEqual([1, 2, 3, 4, 5, 6]);
    }
    expect(events.length).toBe(6);
  });

  it('Brettfelder: 22 Felder, je Farbe passende Orte', () => {
    expect(ring.length).toBe(22);
    const byColor: Record<string, number> = {};
    towns.forEach((t) => (byColor[t.color] = (byColor[t.color] ?? 0) + 1));
    expect(byColor).toEqual({ orange: 2, blue: 3, purple: 3, red: 3, yellow: 3, green: 3 });
  });

  it('jede Rechenaufgabe mit Formel hat eine passende Lösung', () => {
    const failures: string[] = [];
    for (const q of questions) {
      if (q.kind !== 'calc' || q.answer === null) continue;
      const f = q.formulaMl[0];
      if (!f) continue;
      // Variable mit Wert aus dem Aufgabentext einsetzen (z.B. "für x=6.")
      const m = q.promptLines.join(' ').match(/x\s*=\s*(-?\d+)/);
      const formula = m ? f.replace(/(\d)?x/g, (_, d) => `${d ?? ''}(${m[1]})`) : f;
      if (/[a-zA-Z]/.test(formula.replace(/\d+/g, ''))) continue; // Terme mit Variablen werden anders geprüft
      if (!checkNumeric(q.answer, formula)) failures.push(`${q.slide}: ${formula} != ${q.answer}`);
    }
    expect(failures).toEqual([]);
  });

  it('Vereinfachungsaufgaben: Lösung ist gleichwertig zum Ausgangsterm', () => {
    const failures: string[] = [];
    for (const q of questions) {
      if (q.kind !== 'term' || !q.answer || q.formulaMl.length === 0) continue;
      const f = q.formulaMl[0];
      if (!/[x-zA-Z]/.test(f) || f.includes('Berechne') || f.includes('Stelle')) continue;
      if (!checkTerm(q.answer, f)) failures.push(`${q.slide}: ${f} ?= ${q.answer}`);
    }
    expect(failures).toEqual([]);
  });

  it('korrigierte Lösungen sind mathematisch richtig', () => {
    const get = (slide: number) => questions.find((q) => q.slide === slide)!;
    expect(get(33).answer).toBe('3');
    expect(get(42).answer).toBe('19');
    expect(get(55).answer).toBe('37/2');
    expect(checkTerm(get(78).answer!, '-1,7x+3/5x+7/5-2,9x')).toBe(true);
    expect(checkTerm(get(92).answer!, '-3/8*(-4x-4/3)')).toBe(true);
    expect(checkTerm(get(123).answer!, '3*(n-1)')).toBe(true);
    // Figur 68: Fläche = 10x + 5(15 - x)
    expect(checkTerm(get(68).answer!, '10x+5(15-x)')).toBe(true);
  });
});

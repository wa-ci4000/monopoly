import { describe, it, expect } from 'vitest';
import { questions, towns, ring } from './board';
import { EREIGNISSE } from './ereignisse';
import { checkNumeric, checkTerm, evalNumber } from '../engine/expr';

/* Prüft die Datenbasis: jede Aufgabe muss eine zur Formel passende Lösung haben. */
describe('Fragenbank', () => {
  it('hat 17 Orte mit je 6 Fragen und 6 Ereignisse', () => {
    expect(towns.length).toBe(17);
    for (const t of towns) {
      const qs = questions.filter((q) => q.town === t.id);
      expect(qs.map((q) => q.dice).sort()).toEqual([1, 2, 3, 4, 5, 6]);
    }
    expect(EREIGNISSE.length).toBe(12);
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

/* Umformulierte Begründungs-/Klammeraufgaben: genau eine Zahl als Antwort, Gleichung muss stimmen. */
describe('Umformulierte Aufgaben mit eindeutiger Antwort', () => {
  const get = (slide: number) => questions.find((q) => q.slide === slide)!;
  // [Folie, eingesetzter Ausdruck mit der Antwort, Ziel-Term]
  const cases: [number, string, string][] = [
    [97, '5*(3x-5)', '15x-25'],
    [98, '7*(3x-2)', '21x-14'],
    [99, '11*(3+2x)', '33+22x'],
    [100, '17*(-c+3)', '-17c+51'],
    [101, '9*(-2b-3)', '-18b-27'],
    [102, '9*(9a+17)', '81a+153'],
    [111, '3*(x+(-5))+10', '3x-5'],
    [112, 'x-(3+2)+2x', '3x-5'],
    [113, '1/2*(10x-4)-(2x+3)', '3x-5'],
    [114, '2*(6x+5)-3*(3x+5)', '3x-5'],
    [116, '(-3)*(2x+(-4))', '-6x+12'],
    [125, 'a+(a+1)+(a-1)', '3a'],
    [126, 'a+(a+1)+(a+2)+(a+3)', '4a+6'],
    [127, 'a+(a+1)', '2a+1'],
    [128, '3*a*2/15*5', '2a'],
    [129, '(3*a-1)/3+1/3', 'a'],
  ];

  it('alle 16 Aufgaben sind Rechenaufgaben mit einer Zahl als Antwort', () => {
    for (const [slide] of cases) {
      const q = get(slide);
      expect(q.kind, `Folie ${slide}`).toBe('calc');
      expect(evalNumber(q.answer!), `Folie ${slide}`).not.toBeNull();
      expect(q.umformuliert, `Folie ${slide}`).toBeTruthy();
    }
  });

  it('die eingesetzte Antwort macht die Gleichung wahr', () => {
    const failures: string[] = [];
    for (const [slide, expr, target] of cases) {
      if (!checkTerm(expr, target)) failures.push(`${slide}: ${expr} != ${target}`);
    }
    expect(failures).toEqual([]);
  });

  it('die Antwort in der Datenbank entspricht dem Eingesetzten', () => {
    const expected: Record<number, string> = {
      97: '5', 98: '7', 99: '11', 100: '17', 101: '9', 102: '9',
      111: '-5', 112: '2', 113: '3', 114: '5', 116: '12', 125: '3', 126: '6', 127: '1', 128: '2', 129: '1',
    };
    for (const [slide, ans] of Object.entries(expected)) {
      expect(get(Number(slide)).answer).toBe(ans);
    }
  });
});

describe('Ereignisfeld', () => {
  it('zwölf Ereignisse, je Würfelwert eines, alle mit eigener Wirkung', () => {
    expect(EREIGNISSE.map((e) => e.die)).toEqual([1,2,3,4,5,6,7,8,9,10,11,12]);
    // zehn verschiedene Wirkungsarten; "forward" und "goto" kommen mit anderen Schritten/Zielen je zweimal vor
    expect(new Set(EREIGNISSE.map((e) => e.effect.type)).size).toBe(10);
  });
});

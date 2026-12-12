import { describe, it, expect } from 'vitest';
import { checkNumeric, checkTerm, evalNumber, normalize } from './expr';

describe('normalize', () => {
  it('wandelt deutsche Schreibweisen um', () => {
    expect(normalize('0,6')).toBe('0.6');
    expect(normalize('−3 ∙ 2')).toBe('-3*2');
    expect(normalize('6 : 3')).toBe('6/3');
  });
  it('nimmt bei Gleichungen die Seite nach dem letzten "="', () => {
    expect(normalize('5x+10x=15x')).toBe('15x');
  });
});

describe('evalNumber', () => {
  it('rechnet mit Brüchen, Dezimalzahlen und Klammern', () => {
    expect(evalNumber('0,4+1/5')).toBeCloseTo(0.6);
    expect(evalNumber('((1)/(5))')).toBeCloseTo(0.2);
    expect(evalNumber('-((16)/(15))')).toBeCloseTo(-16 / 15);
    expect(evalNumber('-1,2-(2)^(2)*(2,7-((3)/(2)))')).toBeCloseTo(-6);
  });
  it('erkennt Variablen und ungültige Eingaben', () => {
    expect(evalNumber('5x')).toBeNull();
    expect(evalNumber('3+')).toBeNull();
    expect(evalNumber('3/0')).toBeNull();
  });
});

describe('checkNumeric', () => {
  it('akzeptiert Bruch, Dezimalzahl und gerundete Dezimalzahl', () => {
    expect(checkNumeric('3/5', '0.6')).toBe(true);
    expect(checkNumeric('0,6', '3/5')).toBe(true);
    expect(checkNumeric('1,067', '-((16)/(15))'.replace('-', '-'))).toBe(false); // Vorzeichen fehlt
    expect(checkNumeric('-1,067', '-((16)/(15))')).toBe(true);
    expect(checkNumeric('-1,07', '-((16)/(15))')).toBe(false);
  });
  it('lehnt falsche Werte ab', () => {
    expect(checkNumeric('6/5', '3')).toBe(false);
    expect(checkNumeric('', '3')).toBe(false);
  });
});

describe('checkTerm', () => {
  it('erkennt gleichwertige Terme', () => {
    expect(checkTerm('15x', '5x+10x')).toBe(true);
    expect(checkTerm('10x-x', '9x')).toBe(true);
    expect(checkTerm('3,5+1,5x', '3.5+1.5*x')).toBe(true);
    expect(checkTerm('x*2', '2n'.replace('n', 'x'))).toBe(true);
  });
  it('erkennt falsche Terme', () => {
    expect(checkTerm('4x', '5x')).toBe(false);
    expect(checkTerm('5', '5x')).toBe(false);
    expect(checkTerm('2x+1', '2x')).toBe(false);
  });
  it('akzeptiert abweichende Variablennamen bei einer Variable', () => {
    expect(checkTerm('2a', '2n')).toBe(true);
    expect(checkTerm('2(n-1)', '2*(n-1)')).toBe(true);
  });
  it('konstante Terme', () => {
    expect(checkTerm('10', '10')).toBe(true);
    expect(checkTerm('10', '11')).toBe(false);
  });
});

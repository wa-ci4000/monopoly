import { describe, it, expect } from 'vitest';
import { validateName, normalizeName } from './profile';

describe('Spielername', () => {
  it('akzeptiert übliche Namen', () => {
    for (const n of ['Anna', 'Jan-Luca', 'Léa', "D'Artagnan", 'Max 2', 'Ben Kraft']) {
      expect(validateName(n), n).toBeNull();
    }
  });
  it('lehnt zu kurze, zu lange und seltsame Namen ab', () => {
    expect(validateName('A')).not.toBeNull();
    expect(validateName('   ')).not.toBeNull();
    expect(validateName('x'.repeat(17))).not.toBeNull();
    expect(validateName('Max<script>')).not.toBeNull();
    expect(validateName('Anna!')).not.toBeNull();
  });
  it('bereinigt Leerzeichen', () => {
    expect(normalizeName('  Anna   Lena ')).toBe('Anna Lena');
  });
});

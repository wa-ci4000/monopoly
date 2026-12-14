import { load, save } from './store';

/* ------------------------------------------------------------------ *
 * Spielerprofil: Der Name wird beim ersten Start festgelegt, gespeichert
 * und kann nicht mehr geändert werden. Er dient als eindeutige ID in Ligen.
 * ------------------------------------------------------------------ */

export const KEY_PROFILE = 'mm.profile.v1';

export interface Profile {
  name: string;
  createdAt: string;
}

/** Gleiche Regeln wie auf dem Server (server/server.mjs). Gibt eine Fehlermeldung zurück oder null. */
export function validateName(raw: string): string | null {
  const n = raw.trim().replace(/\s+/g, ' ');
  if (n.length < 2) return 'Der Name braucht mindestens 2 Zeichen.';
  if (n.length > 16) return 'Der Name darf höchstens 16 Zeichen lang sein.';
  if (!/^[\p{L}\p{N} .'-]+$/u.test(n)) return 'Im Namen sind nur Buchstaben, Zahlen, Leerzeichen, Punkt, Bindestrich und Apostroph erlaubt.';
  return null;
}

/** Name in der gespeicherten Form (Leerzeichen bereinigt). */
export function normalizeName(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export function getProfile(): Profile | null {
  return load<Profile | null>(KEY_PROFILE, null);
}

/** Speichert das Profil einmalig. Ein bestehendes Profil wird nicht überschrieben. */
export function createProfile(name: string): Profile {
  const existing = getProfile();
  if (existing) return existing;
  const p: Profile = { name: normalizeName(name), createdAt: new Date().toISOString() };
  save(KEY_PROFILE, p);
  return p;
}

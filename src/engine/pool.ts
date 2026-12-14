import { spielAufgaben } from '../data/aufgaben';
import { ring, JAIL_INDEX } from '../data/board';

/**
 * Schwierigkeitsstufe eines Feldes: vordere Felder leicht, hintere schwer.
 * Felder 1–7 -> Stufe 1, 8–14 -> Stufe 2, 15–21 -> Stufe 3. Ecken und Sonderfelder: null.
 */
export function tierOf(ringIndex: number): 1 | 2 | 3 | null {
  if (ring[ringIndex]?.type !== 'town') return null;
  if (ringIndex >= 1 && ringIndex <= 7) return 1;
  if (ringIndex >= 8 && ringIndex <= 14) return 2;
  if (ringIndex >= 15 && ringIndex <= 21) return 3;
  return null;
}

export { JAIL_INDEX };

/**
 * Liefert genau `n` Kandidaten für ein Feld. Zuerst Aufgaben der Stufe des Feldes, die noch nicht
 * gestellt wurden. Reicht das nicht, kommen Aufgaben der Nachbarstufen dazu, dann bereits gestellte.
 * So gibt es immer sechs Kandidaten, solange die Themenauswahl mindestens eine Aufgabe hat.
 */
export function drawCandidates(
  tier: 1 | 2 | 3,
  themen: string[] | null,
  used: string[],
  n = 6,
  rng: () => number = Math.random,
): string[] {
  const selected = spielAufgaben.filter((a) => themen === null || themen.includes(a.thema));
  if (selected.length === 0) throw new Error('Keine Aufgaben für die Themenauswahl');
  // Stufen in Reihenfolge: eigene Stufe, dann die nächstliegenden
  const order = [tier, ...([1, 2, 3] as const).filter((t) => t !== tier).sort((a, b) => Math.abs(a - tier) - Math.abs(b - tier))];
  const pick: string[] = [];
  for (const t of order) {
    const fresh = shuffle(selected.filter((a) => a.schwierigkeit === t && !used.includes(a.id) && !pick.includes(a.id)), rng);
    for (const a of fresh) {
      if (pick.length >= n) break;
      pick.push(a.id);
    }
  }
  // Vorrat erschöpft: bereits gestellte Aufgaben wieder zulassen
  for (const a of shuffle(selected, rng)) {
    if (pick.length >= n) break;
    if (!pick.includes(a.id)) pick.push(a.id);
  }
  // Auswahl sehr klein: Aufgaben mehrfach im Kandidatenkreis
  let k = 0;
  while (pick.length < n) pick.push(pick[k++ % pick.length]);
  return pick.slice(0, n);
}

/**
 * Nächste Aufgabe für ein Feld: die erste noch nicht gestellte Aufgabe der Stufe in
 * Katalogreihenfolge. Ist der Vorrat der Stufe leer, kommen Nachbarstufen, zuletzt Wiederholungen.
 */
export function nextAufgabe(tier: 1 | 2 | 3, themen: string[] | null, used: string[]): string {
  const selected = spielAufgaben.filter((a) => themen === null || themen.includes(a.thema));
  if (selected.length === 0) throw new Error('Keine Aufgaben für die Themenauswahl');
  const order = [tier, ...([1, 2, 3] as const).filter((t) => t !== tier).sort((a, b) => Math.abs(a - tier) - Math.abs(b - tier))];
  for (const t of order) {
    const next = selected.find((a) => a.schwierigkeit === t && !used.includes(a.id));
    if (next) return next.id;
  }
  return (selected.find((a) => a.schwierigkeit === tier) ?? selected[0]).id;
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

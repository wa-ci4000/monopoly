import { spielAufgaben } from '../data/aufgaben';

/**
 * Zieht für jeden Ort sechs Aufgaben (Würfel 1–6) aus den gewählten Themen.
 * Solange die Auswahl groß genug ist, kommt jede Aufgabe pro Ort höchstens einmal vor.
 * Ist die Auswahl kleiner, werden Aufgaben wiederverwendet.
 * Ergebnis: Ort-ID -> Liste von 6 Aufgaben-IDs.
 */
export function buildDeck(townIds: string[], themen: string[] | null, rng: () => number = Math.random): Record<string, string[]> {
  const pool = spielAufgaben.filter((a) => themen === null || themen.includes(a.thema)).map((a) => a.id);
  if (pool.length === 0) throw new Error('Keine Aufgaben für die gewählten Themen');
  const shuffled = shuffle(pool, rng);
  const deck: Record<string, string[]> = {};
  let ptr = 0;
  for (const town of townIds) {
    deck[town] = Array.from({ length: 6 }, () => shuffled[ptr++ % shuffled.length]);
  }
  return deck;
}

export function shuffle<T>(items: T[], rng: () => number = Math.random): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

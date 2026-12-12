import boardJson from './board.json';
import questionsJson from './questions.json';
import eventsJson from './events.json';
import type { BoardData, EventData, QuestionData, TownData, RingField } from './types';

export const board = boardJson as unknown as BoardData;
export const ring: RingField[] = board.ring;
export const towns: TownData[] = board.towns;
export const questions: QuestionData[] = questionsJson as QuestionData[];
export const events: EventData[] = eventsJson as EventData[];

export const RING_SIZE = ring.length; // 22
export const JAIL_INDEX = ring.findIndex((f) => f.type === 'jail');
export const LOS_INDEX = 0;

export const COLOR_LABEL: Record<string, string> = {
  red: 'Rot',
  yellow: 'Gelb',
  green: 'Grün',
  blue: 'Blau',
  purple: 'Lila',
  orange: 'Orange',
};

/** Farben der Straßengruppen (Hex). */
export const COLOR_HEX: Record<string, string> = {
  red: '#e53935',
  yellow: '#fdd835',
  green: '#43a047',
  blue: '#29b6f6',
  purple: '#8e24aa',
  orange: '#fb8c00',
};

export function townById(id: string): TownData {
  const t = towns.find((x) => x.id === id);
  if (!t) throw new Error(`Unbekannter Ort ${id}`);
  return t;
}

export function townAtRing(index: number): TownData | undefined {
  const f = ring[index];
  if (!f || f.type !== 'town') return undefined;
  return townById(f.id);
}

/** Alle Orte einer Farbgruppe. */
export function groupOf(color: string): TownData[] {
  return towns.filter((t) => t.color === color);
}

/** Frage für einen Ort und einen Würfelwert (1-6). */
export function questionFor(townId: string, die: number): QuestionData {
  const q = questions.find((x) => x.town === townId && x.dice === die);
  if (!q) throw new Error(`Keine Frage für ${townId} / ${die}`);
  return q;
}

/** Ereignis für einen Würfelwert von 1-12 (Ereignisfeld). */
export function eventFor(die12: number): EventData {
  const e = events.find((x) => x.dice.includes(die12));
  if (!e) throw new Error(`Kein Ereignis für ${die12}`);
  return e;
}

/** Grid-Position (Zeile, Spalte) eines Feldes am Spielbrett (8 Spalten x 5 Zeilen, Rand). */
export function cellOf(i: number): { row: number; col: number } {
  if (i >= 0 && i <= 7) return { row: 4, col: 7 - i };
  if (i >= 7 && i <= 11) return { row: 11 - i, col: 0 };
  if (i >= 11 && i <= 18) return { row: 0, col: i - 11 };
  return { row: i - 18, col: 7 };
}

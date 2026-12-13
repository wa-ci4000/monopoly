import type { GameState } from '../engine/game';

/** Einfache Speicherung im Gerät (localStorage). Fehler werden still ignoriert. */

export const KEY_LEAGUE = 'mm.league.v1';
export const KEY_ACTIVE = 'mm.activeGame.v1';

export interface GameSetup {
  players: { name: string; color: string; leagueId?: string; ai?: boolean }[];
  durationMs: number;
  questionMs: number;
  matchId?: string;
  themen?: string[]; // ausgewählte Themen (fehlt = alle)
  online?: { leagueId: string; matchId: string }; // Online-Liga: Ergebnis wird an den Server gemeldet
}

export interface ActiveGame {
  setup: GameSetup;
  state: GameState;
}

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Speicher voll oder gesperrt: Spiel läuft trotzdem weiter */
  }
}

export function remove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignorieren */
  }
}

export const PLAYER_COLORS = ['#d81b60', '#00897b', '#5e35b1', '#6d4c41'];

export type FigureKind = 'hat' | 'car' | 'dog' | 'ship';
// Wie beim klassischen Monopoly: Hut, Auto, Hund, Schiff
export const PLAYER_FIGURES: FigureKind[] = ['hat', 'car', 'dog', 'ship'];
export const FIGURE_NAMES: Record<FigureKind, string> = { hat: 'Hut', car: 'Auto', dog: 'Hund', ship: 'Schiff' };

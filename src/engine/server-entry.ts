/* Einstiegspunkt für den Server: alles, was der Server für die Spielregeln braucht, in einer Datei. */
export { reduce, initialState, winnersOf } from './game';
export type { GameState, Action, PlayerState, Phase, QCtx } from './game';
export { checkNumeric, checkTerm } from './expr';
export { tierOf, nextAufgabe } from './pool';
export { aufgabeById, spielAufgaben } from '../data/aufgaben';
export { ring, towns, JAIL_INDEX } from '../data/board';

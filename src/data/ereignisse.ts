/* ------------------------------------------------------------------ *
 * Ereignisfeld: zwölf verschiedene Ereignisse, eines pro Würfelwert (1–12).
 * Jedes Ereignis hat eine eindeutige Wirkung.
 * ------------------------------------------------------------------ */
import type { EventEffect } from './types';

export interface Ereignis {
  die: number; // Würfelwert 1–12
  icon: string;
  titel: string;
  text: string;
  effect: EventEffect;
}

export const EREIGNISSE: Ereignis[] = [
  { die: 1, icon: '🧭', titel: 'Verirrt!', text: 'Du hast dich verlaufen. Gehe 3 Felder zurück.', effect: { type: 'back', steps: 3 } },
  { die: 2, icon: '🚀', titel: 'Schnellzug!', text: 'Der Zug bringt dich direkt nach Schwäbisch Gmünd.', effect: { type: 'goto', target: 'schwaebisch' } },
  { die: 3, icon: '🚨', titel: 'Polizeikontrolle!', text: 'Gehe direkt ins Gefängnis. Du ziehst nicht über Los.', effect: { type: 'jail' } },
  { die: 4, icon: '🌬️', titel: 'Rückenwind!', text: 'Der Wind schiebt dich vorwärts. Gehe 2 Felder vor.', effect: { type: 'forward', steps: 2 } },
  { die: 5, icon: '🚲', titel: 'Abkürzung!', text: 'Du fährst mit dem Rad direkt nach Hussenhofen.', effect: { type: 'goto', target: 'hussenhofen' } },
  { die: 6, icon: '🎉', titel: 'Glückstag!', text: 'Heute hast du Glück: Du erhältst 1 Leben.', effect: { type: 'life', amount: 1 } },
  { die: 7, icon: '🧾', titel: 'Steuerprüfung!', text: 'Das Finanzamt kassiert: Zahle 1 Leben an die Bank.', effect: { type: 'lifeLoss', amount: 1 } },
  { die: 8, icon: '🏁', titel: 'Zurück zum Start!', text: 'Du gehst zurück zu Los. Dafür gibt es hier kein Leben.', effect: { type: 'gotoBack', target: 'los' } },
  { die: 9, icon: '🧮', titel: 'Mathe-Bonus!', text: 'Du hast richtig gerechnet: Gehe 4 Felder vor.', effect: { type: 'forward', steps: 4 } },
  { die: 10, icon: '🎁', titel: 'Geschenk!', text: 'Der reichste Mitspieler schenkt dir 1 Leben.', effect: { type: 'lifeFromRichest' } },
  { die: 11, icon: '🤝', titel: 'Hilfe von allen!', text: 'Jeder Mitspieler, der kann, gibt dir 1 Leben.', effect: { type: 'lifeFromAll' } },
  { die: 12, icon: '😴', titel: 'Ruhetag!', text: 'Hier passiert nichts. Genieße die Aussicht.', effect: { type: 'nothing' } },
];

export function ereignisFor(die: number): Ereignis {
  const e = EREIGNISSE.find((x) => x.die === die);
  if (!e) throw new Error(`Kein Ereignis für ${die}`);
  return e;
}

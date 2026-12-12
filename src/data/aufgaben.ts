import sammlung from './aufgaben.json';

/** Eine Aufgabe aus der Aufgabensammlung Klasse 7. */
export interface Aufgabe {
  id: string;
  quelle: string;
  leitidee: string;
  kapitel: string;
  thema: string;
  typ: 'rechnen' | 'term' | 'begruenden';
  schwierigkeit: number;
  aufgabe: string;
  aufgabeTex: string[];
  figur: string | null;
  formel: string | null;
  antwort: string | null;
  loesungTex: string[];
  hinweis: string[] | null;
  status: string;
}

/** Nur Aufgaben mit eindeutiger Zahl- bzw. Termantwort landen im Spiel. */
export const spielAufgaben: Aufgabe[] = (sammlung.aufgaben as unknown as Aufgabe[]).filter(
  (a) => a.typ !== 'begruenden' && a.antwort !== null,
);

const byId = new Map(spielAufgaben.map((a) => [a.id, a]));

export function aufgabeById(id: string): Aufgabe {
  const a = byId.get(id);
  if (!a) throw new Error(`Aufgabe ${id} nicht gefunden`);
  return a;
}

export interface ThemaInfo {
  kapitel: string;
  thema: string;
  anzahl: number;
}

/** Themen mit Anzahl der Spielaufgaben, geordnet nach Kapitel. */
export const themen: ThemaInfo[] = (() => {
  const m = new Map<string, ThemaInfo>();
  for (const a of spielAufgaben) {
    const cur = m.get(a.thema) ?? { kapitel: a.kapitel, thema: a.thema, anzahl: 0 };
    cur.anzahl++;
    m.set(a.thema, cur);
  }
  return [...m.values()].sort((x, y) => x.kapitel.localeCompare(y.kapitel, 'de') || x.thema.localeCompare(y.thema, 'de'));
})();

/** Die sechs Kapitel (Überschriften Klasse 7), in Reihenfolge. */
export const KAPITEL: string[] = [...new Set(themen.map((t) => t.kapitel))];

/** Anzahl Aufgaben der gewählten Themen (null = alle). */
export function anzahlFuer(auswahl: string[] | null): number {
  return spielAufgaben.filter((a) => auswahl === null || auswahl.includes(a.thema)).length;
}

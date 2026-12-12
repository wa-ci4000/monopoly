import sammlung from './aufgaben.json';

/** Eine Aufgabe aus der Aufgabensammlung Klasse 7. */
export interface Aufgabe {
  id: string;
  quelle: string;
  leitidee: string;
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
  leitidee: string;
  thema: string;
  anzahl: number;
}

/** Themen in Reihenfolge der Leitideen, mit Anzahl der Spielaufgaben. */
export const themen: ThemaInfo[] = (() => {
  const m = new Map<string, ThemaInfo>();
  for (const a of spielAufgaben) {
    const key = `${a.leitidee}|${a.thema}`;
    const cur = m.get(key) ?? { leitidee: a.leitidee, thema: a.thema, anzahl: 0 };
    cur.anzahl++;
    m.set(key, cur);
  }
  return [...m.values()];
})();

export const LEITIDEEN: string[] = [...new Set(themen.map((t) => t.leitidee))];

/** Anzahl Aufgaben der gewählten Themen (null = alle). */
export function anzahlFuer(auswahl: string[] | null): number {
  return spielAufgaben.filter((a) => auswahl === null || auswahl.includes(a.thema)).length;
}

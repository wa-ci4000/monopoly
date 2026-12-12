/* ------------------------------------------------------------------ *
 * Liga: Spielplan (Rundenturnier), Ergebnisse und Tabelle nach Sportregeln.
 * Sieg = 3 Punkte, Unentschieden = 1, Niederlage = 0.
 * ------------------------------------------------------------------ */

export interface LeaguePlayer {
  id: string;
  name: string;
}

export interface MatchResult {
  lives: Record<string, number>; // Spieler-ID -> Leben am Spielende
  playedAt: string; // ISO-Datum
  reportedBy?: string; // Spieler-ID, der das Ergebnis eingetragen hat (Online-Liga)
  correct: Record<string, number>;
  wrong: Record<string, number>;
}

export interface Match {
  id: string;
  round: number;
  home: string; // Spieler-ID
  away: string; // Spieler-ID
  result: MatchResult | null;
}

export interface League {
  id: string;
  name: string;
  players: LeaguePlayer[];
  matches: Match[];
  doubleRound: boolean;
  gameMinutes: number;
  questionSeconds: number;
  createdAt: string;
  themen?: string[]; // ausgewählte Themen für die Ligaspiele
}

export interface TableRow {
  playerId: string;
  name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  livesFor: number;
  livesAgainst: number;
  diff: number;
  points: number;
}

export const POINTS = { win: 3, draw: 1, loss: 0 } as const;

/** Rundenturnier nach dem Kreisverfahren. Bei ungerader Spielerzahl gibt es ein Freilos. */
export function roundRobin(playerIds: string[], doubleRound: boolean): { round: number; home: string; away: string }[] {
  const ids = [...playerIds];
  if (ids.length % 2 === 1) ids.push('__bye__');
  const n = ids.length;
  const rounds: { round: number; home: string; away: string }[] = [];
  const rot = [...ids];
  for (let r = 0; r < n - 1; r++) {
    for (let i = 0; i < n / 2; i++) {
      const a = rot[i];
      const b = rot[n - 1 - i];
      if (a === '__bye__' || b === '__bye__') continue;
      // Heim-/Auswärts abwechselnd, damit nicht immer dieselbe Seite begünstigt wird
      const flip = (r + i) % 2 === 0;
      rounds.push({ round: r + 1, home: flip ? a : b, away: flip ? b : a });
    }
    // Erster Platz bleibt fest, die übrigen rotieren
    const last = rot.pop()!;
    rot.splice(1, 0, last);
  }
  if (!doubleRound) return rounds;
  const offset = n - 1;
  const second = rounds.map((m) => ({ round: m.round + offset, home: m.away, away: m.home }));
  return [...rounds, ...second];
}

export function buildMatches(playerIds: string[], doubleRound: boolean): Match[] {
  return roundRobin(playerIds, doubleRound).map((m, i) => ({
    id: `m${i + 1}`,
    round: m.round,
    home: m.home,
    away: m.away,
    result: null,
  }));
}

/** Tabelle: Punkte, dann Leben-Differenz, dann eigene Leben, dann Name. */
export function table(league: League): TableRow[] {
  const rows = new Map<string, TableRow>();
  for (const p of league.players) {
    rows.set(p.id, { playerId: p.id, name: p.name, played: 0, won: 0, drawn: 0, lost: 0, livesFor: 0, livesAgainst: 0, diff: 0, points: 0 });
  }
  for (const m of league.matches) {
    if (!m.result) continue;
    const h = rows.get(m.home);
    const a = rows.get(m.away);
    if (!h || !a) continue;
    const hl = m.result.lives[m.home] ?? 0;
    const al = m.result.lives[m.away] ?? 0;
    for (const [row, mine, theirs] of [[h, hl, al], [a, al, hl]] as const) {
      row.played++;
      row.livesFor += mine;
      row.livesAgainst += theirs;
    }
    if (hl > al) { h.won++; a.lost++; h.points += POINTS.win; a.points += POINTS.loss; }
    else if (al > hl) { a.won++; h.lost++; a.points += POINTS.win; h.points += POINTS.loss; }
    else { h.drawn++; a.drawn++; h.points += POINTS.draw; a.points += POINTS.draw; }
  }
  const list = [...rows.values()].map((r) => ({ ...r, diff: r.livesFor - r.livesAgainst }));
  return list.sort((x, y) => y.points - x.points || y.diff - x.diff || y.livesFor - x.livesFor || x.name.localeCompare(y.name, 'de'));
}

/** Ergebnis eines Spiels aus den Leben ableiten: der mit den meisten Leben gewinnt. */
export function outcome(lives: Record<string, number>, homeId: string, awayId: string): 'home' | 'away' | 'draw' {
  const h = lives[homeId] ?? 0;
  const a = lives[awayId] ?? 0;
  if (h > a) return 'home';
  if (a > h) return 'away';
  return 'draw';
}

/** Nächstes offenes Spiel (für "Weiter spielen"). */
export function nextOpenMatch(league: League): Match | undefined {
  return league.matches.find((m) => !m.result);
}

/** Vergleiche zwei Spieler im Kopf-an-Kopf (für Anzeige). */
export function headToHead(league: League, a: string, b: string): Match[] {
  return league.matches.filter((m) => (m.home === a && m.away === b) || (m.home === b && m.away === a));
}

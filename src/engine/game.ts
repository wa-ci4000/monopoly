import { ring, towns, RING_SIZE, JAIL_INDEX, townAtRing, townById, groupOf, eventFor, LOS_INDEX } from '../data/board';
import type { EventData } from '../data/types';

/* ------------------------------------------------------------------ *
 * Spielzustand und Regeln. Rein und ohne Zufall: Würfelwerte, Zeit und
 * Antworten kommen als Actions von außen in den Reducer.
 * ------------------------------------------------------------------ */

export const START_LIVES = 3;
export const MAX_PLAYERS = 4;

export interface PlayerState {
  id: number;
  name: string;
  color: string;
  ai: boolean; // Computer-Spieler
  out?: boolean; // hat das Spiel verlassen (wird übersprungen)
  lives: number;
  pos: number;
  correct: number;
  wrong: number;
  cards: string[]; // Ort-IDs, die dem Spieler gehören (Karteninventar)
}

export interface QCtx {
  purpose: 'buy' | 'rent';
  townId: string;
  required: number; // Fragen hintereinander (2 bei vollständiger Farbgruppe)
  answered: number;
  die: number | null; // Würfel für die aktuelle Frage (1-6)
  ownerId: number | null;
  cands: string[] | null; // sechs mögliche Aufgaben (Würfel 1-6 wählt eine)
  aufgabeId: string | null; // gewählte Aufgabe
}

export type Phase =
  | { k: 'await_roll' }
  | { k: 'moving'; path: number[]; i: number; passLos: boolean; then: 'land' | 'land_noevent' | 'end' }
  | { k: 'ask_buy'; townId: string }
  | { k: 'question'; q: QCtx }
  | { k: 'event_draw' }
  | { k: 'event'; event: EventData }
  | { k: 'over' };

export interface LogEntry {
  id: number;
  text: string;
  tone: 'good' | 'bad' | 'info';
}

export interface GameState {
  players: PlayerState[];
  owners: Record<string, number | null>; // Ort-ID -> Spieler-ID
  current: number;
  phase: Phase;
  turn: number;
  endsAt: number | null;
  durationMs: number;
  questionMs: number;
  log: LogEntry[];
  logSeq: number;
  winnerIds: number[];
  used: string[]; // beantwortete Aufgaben, werden nicht wieder gestellt
  themen: string[] | null; // Themenauswahl (null = alle)
}

export type Action =
  | { type: 'start'; players: { name: string; color: string; ai?: boolean }[]; durationMs: number; questionMs: number; now: number; themen?: string[] | null }
  | { type: 'setCands'; cands: string[] }
  | { type: 'roll'; value: number }
  | { type: 'arrive' }
  | { type: 'chooseBuy'; accept: boolean }
  | { type: 'setDie'; value: number }
  | { type: 'answer'; result: 'correct' | 'wrong' }
  | { type: 'eventDraw'; die12: number }
  | { type: 'applyEvent' }
  | { type: 'tick'; now: number }
  | { type: 'timeout' }
  | { type: 'leave'; player: number }
  | { type: 'finish' };

export function initialState(): GameState {
  return {
    players: [],
    owners: {},
    current: 0,
    phase: { k: 'over' },
    turn: 0,
    endsAt: null,
    durationMs: 0,
    questionMs: 60000,
    log: [],
    logSeq: 0,
    winnerIds: [],
    used: [],
    themen: null,
  };
}

function addLog(s: GameState, text: string, tone: LogEntry['tone'] = 'info'): GameState {
  const seq = s.logSeq + 1;
  return { ...s, log: [...s.log, { id: seq, text, tone }].slice(-60), logSeq: seq };
}

function patchPlayer(s: GameState, idx: number, patch: Partial<PlayerState>): GameState {
  return { ...s, players: s.players.map((p, i) => (i === idx ? { ...p, ...patch } : p)) };
}

/** Schritte in eine Richtung. Gibt den Pfad (ohne Startfeld) und an, ob Los überquert wird. */
export function walk(from: number, steps: number, dir: 1 | -1): { path: number[]; passLos: boolean } {
  const path: number[] = [];
  let passLos = false;
  let pos = from;
  for (let k = 0; k < steps; k++) {
    pos = (pos + dir + RING_SIZE) % RING_SIZE;
    path.push(pos);
    if (dir === 1 && pos === LOS_INDEX) passLos = true;
  }
  return { path, passLos };
}

function startMoving(s: GameState, path: number[], passLos: boolean, then: 'land' | 'land_noevent' | 'end'): GameState {
  if (path.length === 0) {
    const pos = s.players[s.current].pos;
    return then === 'end' ? endTurn(s) : resolveLanding(s, pos, then === 'land');
  }
  return { ...s, phase: { k: 'moving', path, i: 0, passLos, then } };
}

function endTurn(s: GameState): GameState {
  if (s.players.length === 0) return s;
  // Nächster Spieler, der noch im Spiel ist
  let next = s.current;
  for (let k = 1; k <= s.players.length; k++) {
    const c = (s.current + k) % s.players.length;
    if (!s.players[c].out) {
      next = c;
      break;
    }
  }
  return { ...s, current: next, turn: s.turn + 1, phase: { k: 'await_roll' } };
}

function ownsWholeGroup(s: GameState, ownerId: number, color: string): boolean {
  return groupOf(color).every((t) => s.owners[t.id] === ownerId);
}

function resolveLanding(s: GameState, pos: number, allowEvent: boolean): GameState {
  const field = ring[pos];
  const cur = s.players[s.current];

  if (field.type === 'town') {
    const town = townAtRing(pos)!;
    const owner = s.owners[town.id];
    if (owner === null || owner === undefined) {
      return { ...s, phase: { k: 'ask_buy', townId: town.id } };
    }
    if (owner === cur.id) {
      return addLog(endTurn(s), `${cur.name} ist auf dem eigenen Ort ${town.name}.`, 'info');
    }
    const required = ownsWholeGroup(s, owner, town.color) ? 2 : 1;
    const withLog = addLog(s, `${cur.name} muss Miete an ${s.players[owner].name} zahlen (${town.name}).`, 'info');
    return {
      ...withLog,
      phase: { k: 'question', q: { purpose: 'rent', townId: town.id, required, answered: 0, die: null, ownerId: owner, cands: null, aufgabeId: null } },
    };
  }

  if (field.type === 'event') {
    return allowEvent ? { ...s, phase: { k: 'event_draw' } } : endTurn(s);
  }

  if (field.type === 'goto-jail') {
    const st = addLog(s, `${cur.name} muss ins Gefängnis.`, 'bad');
    return { ...st, phase: { k: 'moving', path: [JAIL_INDEX], i: 0, passLos: false, then: 'end' } };
  }

  // Los, Frei Parken, Gefängnis (nur zu Besuch): keine weitere Aktion
  return endTurn(s);
}

export function winnersOf(players: PlayerState[]): number[] {
  if (players.length === 0) return [];
  const max = Math.max(...players.map((p) => p.lives));
  return players.filter((p) => p.lives === max).map((p) => p.id);
}

export function reduce(s: GameState, a: Action): GameState {
  switch (a.type) {
    case 'start': {
      const players: PlayerState[] = a.players.slice(0, MAX_PLAYERS).map((p, i) => ({
        id: i,
        name: p.name,
        color: p.color,
        ai: !!p.ai,
        lives: START_LIVES,
        pos: LOS_INDEX,
        correct: 0,
        wrong: 0,
        cards: [],
      }));
      const owners: Record<string, number | null> = {};
      for (const t of towns) owners[t.id] = null;
      const st: GameState = {
        ...initialState(),
        players,
        owners,
        phase: { k: 'await_roll' },
        durationMs: a.durationMs,
        questionMs: a.questionMs,
        endsAt: a.now + a.durationMs,
        turn: 1,
        used: [],
        themen: a.themen ?? null,
      };
      return addLog(st, `Spiel gestartet. Jeder hat ${START_LIVES} Leben.`, 'info');
    }

    case 'roll': {
      if (s.phase.k !== 'await_roll') return s;
      const cur = s.players[s.current];
      const { path, passLos } = walk(cur.pos, a.value, 1);
      return startMoving(addLog(s, `${cur.name} würfelt ${a.value}.`), path, passLos, 'land');
    }

    case 'arrive': {
      if (s.phase.k !== 'moving') return s;
      const ph = s.phase;
      const idx = s.current;
      const newPos = ph.path[ph.path.length - 1];
      let st = patchPlayer(s, idx, { pos: newPos });
      if (ph.passLos) {
        const lives = st.players[idx].lives + 1;
        st = addLog(patchPlayer(st, idx, { lives }), `${s.players[idx].name} überquert Los und erhält 1 Leben.`, 'good');
      }
      if (ph.then === 'end') return endTurn(st);
      return resolveLanding(st, newPos, ph.then === 'land');
    }

    case 'chooseBuy': {
      if (s.phase.k !== 'ask_buy') return s;
      const townId = s.phase.townId;
      const cur = s.players[s.current];
      if (!a.accept) {
        return addLog(endTurn(s), `${cur.name} verzichtet auf ${townById(townId).name}.`);
      }
      const st: GameState = {
        ...s,
        phase: { k: 'question', q: { purpose: 'buy', townId, required: 1, answered: 0, die: null, ownerId: null, cands: null, aufgabeId: null } },
      };
      return addLog(st, `${cur.name} möchte ${townById(townId).name} erkaufen.`);
    }

    case 'setCands': {
      if (s.phase.k !== 'question' || s.phase.q.cands !== null) return s;
      return { ...s, phase: { k: 'question', q: { ...s.phase.q, cands: a.cands } } };
    }

    case 'setDie': {
      if (s.phase.k !== 'question' || s.phase.q.die !== null) return s;
      const q = s.phase.q;
      const aufgabeId = q.cands ? q.cands[a.value - 1] ?? null : null;
      return { ...s, phase: { k: 'question', q: { ...q, die: a.value, aufgabeId } } };
    }

    case 'answer': {
      if (s.phase.k !== 'question') return s;
      const q = s.phase.q;
      const idx = s.current;
      const cur = s.players[idx];
      const town = townById(q.townId);
      const correct = a.result === 'correct';
      let st = patchPlayer(s, idx, correct ? { correct: cur.correct + 1 } : { wrong: cur.wrong + 1 });
      if (q.aufgabeId) st = { ...st, used: [...(st.used ?? []), q.aufgabeId] };

      if (q.purpose === 'buy') {
        if (correct) {
          st = { ...st, owners: { ...st.owners, [q.townId]: idx } };
          st = patchPlayer(st, idx, { cards: [...st.players[idx].cards, q.townId] });
          st = addLog(st, `${cur.name} hat ${town.name} erkauft!`, 'good');
        } else {
          st = patchPlayer(st, idx, { lives: Math.max(0, cur.lives - 1) });
          st = addLog(st, `${cur.name} verliert 1 Leben (${town.name} nicht erkauft).`, 'bad');
        }
        return endTurn(st);
      }

      // Miete: falsche Antwort kostet ein Leben, es geht an den Besitzer
      if (correct) {
        st = addLog(st, `${cur.name} löst die Mietfrage richtig.`, 'good');
      } else {
        const owner = q.ownerId!;
        const amount = cur.lives > 0 ? 1 : 0;
        st = patchPlayer(st, idx, { lives: cur.lives - amount });
        st = patchPlayer(st, owner, { lives: st.players[owner].lives + amount });
        st = addLog(st, `${cur.name} gibt 1 Leben an ${st.players[owner].name} ab.`, 'bad');
      }
      const answered = q.answered + 1;
      if (answered < q.required) {
        return { ...st, phase: { k: 'question', q: { ...q, answered, die: null, cands: null, aufgabeId: null } } };
      }
      return endTurn(st);
    }

    case 'eventDraw': {
      if (s.phase.k !== 'event_draw') return s;
      return { ...s, phase: { k: 'event', event: eventFor(a.die12) } };
    }

    case 'applyEvent': {
      if (s.phase.k !== 'event') return s;
      const eff = s.phase.event.effect;
      const idx = s.current;
      const cur = s.players[idx];
      if (eff.type === 'life') {
        const amount = eff.amount ?? 1;
        const st = patchPlayer(s, idx, { lives: cur.lives + amount });
        return endTurn(addLog(st, `${cur.name} erhält ${amount} Leben (Glückstag).`, 'good'));
      }
      if (eff.type === 'jail') {
        return startMoving(addLog(s, `${cur.name} geht ins Gefängnis.`, 'bad'), [JAIL_INDEX], false, 'end');
      }
      if (eff.type === 'back') {
        const steps = eff.steps ?? 3;
        const { path } = walk(cur.pos, steps, -1);
        return startMoving(addLog(s, `${cur.name} geht ${steps} Felder zurück.`, 'bad'), path, false, 'land_noevent');
      }
      if (eff.type === 'forward') {
        const { path, passLos } = walk(cur.pos, eff.steps, 1);
        return startMoving(addLog(s, `${cur.name} geht ${eff.steps} Felder vor.`), path, passLos, 'land_noevent');
      }
      if (eff.type === 'gotoBack') {
        const target = ring.findIndex((f) => f.id === eff.target);
        const steps = (cur.pos - target + RING_SIZE) % RING_SIZE;
        const { path } = walk(cur.pos, steps, -1);
        return startMoving(addLog(s, `${cur.name} geht zurück zu ${ring[target].name}.`), path, false, 'land_noevent');
      }
      if (eff.type === 'lifeLoss') {
        const st = patchPlayer(s, idx, { lives: Math.max(0, cur.lives - eff.amount) });
        return endTurn(addLog(st, `${cur.name} zahlt ${eff.amount} Leben an die Bank.`, 'bad'));
      }
      if (eff.type === 'lifeFromRichest') {
        let st = s;
        const others = s.players.filter((p) => p.id !== idx && p.lives > 0);
        if (others.length > 0) {
          const richest = others.reduce((a, b) => (b.lives > a.lives ? b : a));
          st = patchPlayer(st, richest.id, { lives: richest.lives - 1 });
          st = patchPlayer(st, idx, { lives: cur.lives + 1 });
          st = addLog(st, `${richest.name} schenkt ${cur.name} 1 Leben.`, 'good');
        } else {
          st = addLog(st, 'Kein Mitspieler hat ein Leben zum Schenken.', 'info');
        }
        return endTurn(st);
      }
      if (eff.type === 'lifeFromAll') {
        let st = s;
        let gained = 0;
        for (const p of s.players) {
          if (p.id === idx || p.lives <= 0) continue;
          st = patchPlayer(st, p.id, { lives: p.lives - 1 });
          gained++;
        }
        st = patchPlayer(st, idx, { lives: st.players[idx].lives + gained });
        return endTurn(addLog(st, `${cur.name} bekommt ${gained} Leben von den Mitspielern.`, gained > 0 ? 'good' : 'info'));
      }
      if (eff.type === 'nothing') {
        return endTurn(addLog(s, `${cur.name}: Ruhetag, nichts passiert.`));
      }
      // goto: vorrücken bis zu einem Zielfeld
      const target = ring.findIndex((f) => f.id === eff.target);
      const steps = (target - cur.pos + RING_SIZE) % RING_SIZE;
      const { path, passLos } = walk(cur.pos, steps, 1);
      return startMoving(addLog(s, `${cur.name} rückt vor bis ${ring[target].name}.`), path, passLos, 'land_noevent');
    }

    case 'tick': {
      if (s.endsAt === null || s.phase.k === 'over') return s;
      if (a.now >= s.endsAt) return { ...s, phase: { k: 'over' }, winnerIds: winnersOf(s.players) };
      return s;
    }

    case 'timeout': {
      // Zeit für Würfeln oder Aufgabe abgelaufen: Runde ausgesetzt, ohne Folgen für Leben
      if (s.phase.k !== 'await_roll' && s.phase.k !== 'question') return s;
      const cur = s.players[s.current];
      return endTurn(addLog(s, `${cur.name}: Zeit abgelaufen, die Runde wird ausgesetzt.`, 'bad'));
    }

    case 'leave': {
      // Spieler verlässt das Spiel: verliert, wird übersprungen, das Spiel läuft weiter
      const p = s.players[a.player];
      if (!p || p.out || s.phase.k === 'over') return s;
      let st = patchPlayer(s, a.player, { out: true, lives: 0 });
      st = addLog(st, `${p.name} hat das Spiel verlassen.`, 'bad');
      const active = st.players.filter((x) => !x.out);
      if (active.length <= 1) {
        return { ...st, phase: { k: 'over' }, winnerIds: active.map((x) => x.id) };
      }
      return st.current === a.player ? endTurn(st) : st;
    }

    case 'finish':
      return { ...s, phase: { k: 'over' }, winnerIds: winnersOf(s.players) };
  }
}

/** Anzahl eigener Karten je Farbgruppe. */
export function groupProgress(s: GameState, playerId: number): Record<string, { owned: number; total: number }> {
  const out: Record<string, { owned: number; total: number }> = {};
  for (const t of towns) {
    const g = out[t.color] ?? { owned: 0, total: 0 };
    g.total += 1;
    if (s.owners[t.id] === playerId) g.owned += 1;
    out[t.color] = g;
  }
  return out;
}

import { useEffect, useReducer, useRef, useState } from 'react';
import { ring, townById, JAIL_INDEX } from '../data/board';
import { aufgabeById } from '../data/aufgaben';
import { reduce, initialState, type GameState } from '../engine/game';
import { nextAufgabe, tierOf } from '../engine/pool';
import { Scene } from '../components/Scene';
import { Board } from '../components/Board';
import { PlayerPanel } from '../components/PlayerPanel';
import { QuestionModal, type AnswerResult } from '../components/QuestionModal';
import { EventDrawModal, EventResultModal } from '../components/EventModal';
import { Overlay } from '../components/Overlay';
import { Dice3D } from '../components/Dice3D';
import { Tutorial } from '../components/Tutorial';
import { Confetti, FloatText } from '../components/Fx';
import { Timer } from '../components/Timer';
import { useDie } from '../components/useDie';
import { save, remove, KEY_ACTIVE, type GameSetup } from '../lib/store';

const KEY_TUTORIAL_SEEN = 'mm.tutorialSeen.v1';

interface Props {
  setup: GameSetup;
  resume?: GameState;
  onFinish: (state: GameState) => void;
  onExit: () => void;
}

function fmt(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Trefferquote des Computers je Schwierigkeitsstufe. */
const AI_SKILL: Record<number, number> = { 1: 0.8, 2: 0.6, 3: 0.45 };

export function Game({ setup, resume, onFinish, onExit }: Props) {
  const [state, dispatch] = useReducer(reduce, resume ?? initialState());
  const [now, setNow] = useState(Date.now());
  const [shownPos, setShownPos] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);
  const [tutorial, setTutorial] = useState(() => !resume && !localStorage.getItem(KEY_TUTORIAL_SEEN));
  const die = useDie();
  const [centerDie, setCenterDie] = useState<{ value: number; caption: string } | null>(null);
  const reported = useRef(false);
  const started = useRef(false);
  const prevState = useRef<GameState | null>(null);
  const [fx, setFx] = useState<{ text: string; tone: 'good' | 'bad' | 'info'; key: number } | null>(null);
  const [burst, setBurst] = useState<number>(0);
  const [scene, setScene] = useState<{ kind: 'jail' | 'free'; key: number } | null>(null);
  const FREE_INDEX = ring.findIndex((f) => f.type === 'free');

  // Szene verschwindet nach kurzer Zeit
  useEffect(() => {
    if (!scene) return;
    const t = window.setTimeout(() => setScene(null), 1900);
    return () => window.clearTimeout(t);
  }, [scene]);

  // Rückmeldung für Leben und Kauf: schwebender Text und Konfetti
  useEffect(() => {
    const prev = prevState.current;
    prevState.current = state;
    if (!prev || prev.players.length === 0) return;
    state.players.forEach((p, i) => {
      const q = prev.players[i];
      if (!q) return;
      if (p.lives !== q.lives) {
        const d = p.lives - q.lives;
        setFx({ text: `${d > 0 ? '+' : ''}${d} ❤ ${p.name}`, tone: d > 0 ? 'good' : 'bad', key: Date.now() + i });
      }
      if (p.cards.length > q.cards.length) setBurst(Date.now());
      if (p.pos !== q.pos && p.pos === JAIL_INDEX) setScene({ kind: 'jail', key: Date.now() });
      if (p.pos !== q.pos && p.pos === FREE_INDEX) setScene({ kind: 'free', key: Date.now() });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const closeTutorial = () => {
    localStorage.setItem(KEY_TUTORIAL_SEEN, '1');
    setTutorial(false);
  };

  // Spielstart (nur bei neuem Spiel)
  useEffect(() => {
    if (resume || started.current) return;
    started.current = true;
    dispatch({
      type: 'start',
      players: setup.players.map((p) => ({ name: p.name, color: p.color, ai: !!p.ai })),
      durationMs: setup.durationMs,
      questionMs: setup.questionMs,
      now: Date.now(),
      themen: setup.themen ?? null,
    });
  }, [resume, setup]);

  // Uhr
  useEffect(() => {
    const iv = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: 'tick', now: t });
    }, 250);
    return () => window.clearInterval(iv);
  }, []);

  // Stand speichern
  useEffect(() => {
    if (state.players.length === 0) return;
    if (state.phase.k === 'over') remove(KEY_ACTIVE);
    else save(KEY_ACTIVE, { setup, state });
  }, [state, setup]);

  // Ergebnis einmal melden
  useEffect(() => {
    if (state.phase.k === 'over' && state.players.length > 0 && !reported.current) {
      reported.current = true;
      onFinish(state);
    }
  }, [state, onFinish]);

  // Bewegung animieren: Figur zieht Feld für Feld, danach "arrive"
  useEffect(() => {
    if (state.phase.k !== 'moving') {
      setShownPos(null);
      return;
    }
    const path = state.phase.path;
    let i = 0;
    let t = 0;
    setStep(0);
    setShownPos(state.players[state.current].pos);
    const next = () => {
      if (i < path.length) {
        setShownPos(path[i]);
        i++;
        setStep(i);
        t = window.setTimeout(next, 380);
      } else {
        t = window.setTimeout(() => dispatch({ type: 'arrive' }), 420);
      }
    };
    t = window.setTimeout(next, 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  // Nächste Aufgabe: ohne Würfel, in Katalogreihenfolge (Aufgabe 1, dann 2, …)
  useEffect(() => {
    const ph = state.phase;
    if (ph.k !== 'question' || ph.q.cands !== null) return;
    const idx = ring.findIndex((f) => f.id === ph.q.townId);
    const id = nextAufgabe(tierOf(idx) ?? 1, state.themen, state.used);
    dispatch({ type: 'setCands', cands: [id] });
    dispatch({ type: 'setDie', value: 1 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  const cur = state.players[state.current];
  const phase = state.phase;
  const aiTurn = !!cur?.ai && phase.k !== 'over';
  const remainingGame = state.endsAt !== null ? state.endsAt - now : 0;
  const highlightRing = phase.k === 'ask_buy' ? ring.findIndex((f) => f.id === phase.townId) : null;

  // Der gewürfelte Wert bleibt in der Tischmitte liegen, bis der nächste Wurf beginnt
  const rollMove = () => {
    setCenterDie(null);
    die.roll(6, (v) => {
      setCenterDie({ value: v, caption: `${cur?.name ?? ''} hat ${v} gewürfelt` });
      dispatch({ type: 'roll', value: v });
    });
  };
  const rollEvent = () => die.roll(12, (v) => dispatch({ type: 'eventDraw', die12: v }));

  // Würfel-Countdown: 15 Sekunden. Läuft die Zeit ab, setzt der Spieler die Runde aus.
  const ROLL_MS = 15000;
  const rollStart = useRef<number>(Date.now());
  const [rollLeft, setRollLeft] = useState(ROLL_MS);
  useEffect(() => {
    const humanRoll = phase.k === 'await_roll' && !aiTurn && !die.busy;
    if (!humanRoll) return;
    rollStart.current = Date.now();
    setRollLeft(ROLL_MS);
    const iv = window.setInterval(() => {
      const left = ROLL_MS - (Date.now() - rollStart.current);
      if (left <= 0) {
        window.clearInterval(iv);
        setRollLeft(0);
        dispatch({ type: 'timeout' });
      } else {
        setRollLeft(left);
      }
    }, 100);
    return () => window.clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.turn, phase.k, aiTurn, die.busy]);

  // Computer-Spieler: handelt automatisch mit kurzen Pausen
  useEffect(() => {
    if (!aiTurn || die.busy) return;
    let t = 0;
    switch (phase.k) {
      case 'await_roll':
        t = window.setTimeout(rollMove, 900);
        break;
      case 'ask_buy':
        t = window.setTimeout(() => dispatch({ type: 'chooseBuy', accept: true }), 900);
        break;
      case 'event_draw':
        t = window.setTimeout(rollEvent, 900);
        break;
      case 'event':
        t = window.setTimeout(() => dispatch({ type: 'applyEvent' }), 1400);
        break;
      case 'question': {
        if (phase.q.die === null) break; // Würfel läuft
        const aufgabe = phase.q.aufgabeId ? aufgabeById(phase.q.aufgabeId) : null;
        const tier = aufgabe?.schwierigkeit ?? 2;
        const ok = Math.random() < (AI_SKILL[tier] ?? 0.6);
        t = window.setTimeout(() => dispatch({ type: 'answer', result: ok ? 'correct' : 'wrong' }), 2200);
        break;
      }
      default:
        break;
    }
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, aiTurn, die.busy]);

  const lastLog = state.log.slice(-6).reverse();
  const humanQuestion = phase.k === 'question' && phase.q.die !== null && !!phase.q.aufgabeId && !aiTurn;

  return (
    <div className="game">
      <header className="game-top">
        <div className="game-title">
          <strong>Mathe-Monopoly</strong>
        </div>
        <div className={`game-clock ${remainingGame < 60000 ? 'clock-urgent' : ''}`} aria-label="Restzeit des Spiels">
          ⏱ {state.endsAt !== null ? fmt(remainingGame) : '--:--'}
        </div>
        <div className="btn-row game-top-actions">
          <button className="btn btn-ghost btn-small" onClick={() => setTutorial(true)} aria-label="Anleitung">?</button>
          <button className="btn btn-ghost btn-small" onClick={() => setConfirmExit(true)}>Beenden</button>
        </div>
      </header>

      <main className="game-main">
        <div className="board-wrap">
          <Board
            players={state.players}
            owners={state.owners}
            current={state.current}
            shownPos={shownPos}
            step={step}
            highlightRing={highlightRing}
            centerDie={die.busy ? { value: die.face, rolling: true, caption: 'Würfelt …' } : centerDie ? { ...centerDie, rolling: false } : null}
          />
          {fx && <FloatText key={fx.key} text={fx.text} tone={fx.tone} burst={fx.key} />}
          {burst > 0 && <Confetti burst={burst} count={60} />}
        </div>

        <section className="turn-bar" aria-live="polite">
          {phase.k === 'over' ? (
            <strong>Spiel beendet</strong>
          ) : (
            <>
              <span className="turn-name">
                Am Zug: <strong>{cur?.name}</strong>{cur?.ai && <span className="badge badge-ai">Computer</span>}
              </span>
              <span className="turn-status">{statusText(state, aiTurn)}</span>
            </>
          )}
          {phase.k === 'await_roll' && !aiTurn && (
            <div className="roll-area">
              <Dice3D value={die.face} rolling={die.busy} size={64} />
              <Timer remaining={rollLeft} total={ROLL_MS} />
              <button className="btn btn-primary btn-big" onClick={rollMove} disabled={die.busy}>
                {die.busy ? 'Würfelt …' : `Würfeln (${Math.ceil(rollLeft / 1000)} s)`}
              </button>
            </div>
          )}
        </section>

        {state.players.length > 0 && (
          <section className="players-grid">
            {state.players.map((p) => (
              <PlayerPanel key={p.id} state={state} playerId={p.id} active={p.id === state.current && phase.k !== 'over'} />
            ))}
          </section>
        )}

        <section className="log" aria-label="Spielverlauf">
          <h3>Verlauf</h3>
          <ul>
            {lastLog.map((l) => (
              <li key={l.id} className={`log-${l.tone}`}>{l.text}</li>
            ))}
          </ul>
        </section>
      </main>

      {scene && <Scene key={scene.key} kind={scene.kind} />}
      {tutorial && <Tutorial onClose={closeTutorial} />}

      {phase.k === 'ask_buy' && !aiTurn && (
        <Overlay label="Ort erkaufen">
          <span className="eyebrow">Freies Feld</span>
          <h2 className="title-sm">{townById(phase.townId).name} erkaufen?</h2>
          <p>
            Dafür musst du eine Aufgabe in {state.questionMs / 1000} Sekunden lösen.
            Gelingt es nicht, verlierst du 1 Leben. Der nächste Besucher darf es dann versuchen.
          </p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'chooseBuy', accept: true })}>Ja, Aufgabe lösen</button>
            <button className="btn btn-ghost" onClick={() => dispatch({ type: 'chooseBuy', accept: false })}>Nein, weiter</button>
          </div>
        </Overlay>
      )}

      {humanQuestion && phase.k === 'question' && (
        <QuestionModal
          key={`${phase.q.townId}-${phase.q.answered}-${phase.q.aufgabeId}`}
          q={phase.q}
          aufgabe={aufgabeById(phase.q.aufgabeId!)}
          questionMs={state.questionMs}
          playerName={cur.name}
          onResult={(r: AnswerResult) => (r === 'timeout' ? dispatch({ type: 'timeout' }) : dispatch({ type: 'answer', result: r }))}
        />
      )}

      {phase.k === 'event_draw' && !aiTurn && (
        <EventDrawModal face={die.face} busy={die.busy} onRoll={rollEvent} />
      )}

      {phase.k === 'event' && !aiTurn && (
        <EventResultModal text={phase.event.text} onApply={() => dispatch({ type: 'applyEvent' })} />
      )}

      {confirmExit && (
        <Overlay label="Spiel beenden">
          <h2 className="title-sm">Spiel abbrechen?</h2>
          <p>Der Spielstand geht verloren.</p>
          <div className="btn-row">
            <button className="btn btn-bad" onClick={() => { remove(KEY_ACTIVE); onExit(); }}>Abbrechen</button>
            <button className="btn btn-ghost" onClick={() => setConfirmExit(false)}>Weiterspielen</button>
          </div>
        </Overlay>
      )}

      {phase.k === 'over' && <EndScreen state={state} onExit={onExit} />}
    </div>
  );
}

function statusText(s: GameState, aiTurn: boolean): string {
  const ph = s.phase;
  if (aiTurn) {
    switch (ph.k) {
      case 'await_roll': return 'Computer würfelt …';
      case 'moving': return 'Figur bewegt sich …';
      case 'ask_buy': return 'Computer überlegt, ob er kauft …';
      case 'question': return 'Computer löst eine Aufgabe …';
      case 'event_draw': return 'Ereignisfeld …';
      case 'event': return 'Ereigniskarte …';
      default: return '';
    }
  }
  switch (ph.k) {
    case 'await_roll': return 'Würfeln, dann ziehen.';
    case 'moving': return 'Figur bewegt sich …';
    case 'ask_buy': return 'Möchtest du den Ort erkaufen?';
    case 'question': return 'Aufgabe lösen.';
    case 'event_draw': return 'Ereignisfeld!';
    case 'event': return 'Ereigniskarte.';
    case 'over': return '';
  }
}

function EndScreen({ state, onExit }: { state: GameState; onExit: () => void }) {
  const ranking = [...state.players].sort((a, b) => b.lives - a.lives || b.correct - a.correct);
  const winners = state.winnerIds.map((id) => state.players[id]);
  const draw = winners.length > 1;
  return (
    <Overlay label="Spielende">
      <span className="eyebrow">Zeit ist um</span>
      <h2 className="title-sm">{draw ? 'Unentschieden!' : `${winners[0]?.name ?? ''} gewinnt!`}</h2>
      {!draw && (
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.12}s`, background: ['#f5b400', '#e53935', '#43a047', '#29b6f6', '#8e24aa'][i % 5] }} />
          ))}
        </div>
      )}
      <table className="rank-table">
        <thead><tr><th>Spieler</th><th>Leben</th><th>✓</th><th>✗</th></tr></thead>
        <tbody>
          {ranking.map((p) => (
            <tr key={p.id}><td>{p.name}{p.ai ? ' (Computer)' : ''}</td><td>{p.lives}</td><td>{p.correct}</td><td>{p.wrong}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="muted">
        Gewonnen hat, wer am Ende die meisten Leben besitzt.
      </p>
      <button className="btn btn-primary" onClick={onExit}>Zum Start</button>
    </Overlay>
  );
}


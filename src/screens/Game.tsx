import { useEffect, useReducer, useRef, useState } from 'react';
import { ring, townById, towns } from '../data/board';
import { aufgabeById } from '../data/aufgaben';
import { buildDeck } from '../engine/deck';
import { reduce, initialState, type GameState, type Action } from '../engine/game';
import { Board } from '../components/Board';
import { PlayerPanel } from '../components/PlayerPanel';
import { QuestionModal, type AnswerResult } from '../components/QuestionModal';
import { EventDrawModal, EventResultModal } from '../components/EventModal';
import { Overlay } from '../components/Overlay';
import { useDie, Die } from '../components/useDie';
import { save, remove, KEY_ACTIVE, type GameSetup } from '../lib/store';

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

export function Game({ setup, resume, onFinish, onExit }: Props) {
  const [state, dispatch] = useReducer(reduce, resume ?? initialState());
  const [now, setNow] = useState(Date.now());
  const [shownPos, setShownPos] = useState<number | null>(null);
  const [confirmExit, setConfirmExit] = useState(false);
  const die = useDie();
  const reported = useRef(false);
  const started = useRef(false);
  const questionRolling = useRef(false);

  const dispatchAction = (a: Action) => dispatch(a);

  // Spielstart (nur bei neuem Spiel)
  useEffect(() => {
    if (resume || started.current) return;
    started.current = true;
    dispatch({
      type: 'start',
      players: setup.players.map((p) => ({ name: p.name, color: p.color })),
      durationMs: setup.durationMs,
      questionMs: setup.questionMs,
      now: Date.now(),
      deck: buildDeck(towns.map((t) => t.id), setup.themen ?? null),
    });
  }, [resume, setup]);

  // Uhr für die Spielzeit
  useEffect(() => {
    const iv = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: 'tick', now: t });
    }, 250);
    return () => window.clearInterval(iv);
  }, []);

  // Zustand speichern, solange das Spiel läuft
  useEffect(() => {
    if (state.players.length === 0) return;
    if (state.phase.k === 'over') {
      remove(KEY_ACTIVE);
    } else {
      save(KEY_ACTIVE, { setup, state });
    }
  }, [state, setup]);

  // Spielende: Ergebnis einmal melden
  useEffect(() => {
    if (state.phase.k === 'over' && state.players.length > 0 && !reported.current) {
      reported.current = true;
      onFinish(state);
    }
  }, [state, onFinish]);

  // Bewegung animieren: Figur läuft Feld für Feld, dann "arrive"
  useEffect(() => {
    if (state.phase.k !== 'moving') {
      setShownPos(null);
      return;
    }
    const path = state.phase.path;
    let i = 0;
    let t = 0;
    setShownPos(state.players[state.current].pos);
    const step = () => {
      if (i < path.length) {
        setShownPos(path[i]);
        i++;
        t = window.setTimeout(step, 300);
      } else {
        t = window.setTimeout(() => dispatchAction({ type: 'arrive' }), 350);
      }
    };
    t = window.setTimeout(step, 200);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  // Fragenwürfel automatisch werfen, sobald eine Frage ansteht
  useEffect(() => {
    if (state.phase.k !== 'question' || state.phase.q.die !== null) return;
    if (questionRolling.current) return;
    questionRolling.current = true;
    die.roll(6, (v) => {
      questionRolling.current = false;
      dispatch({ type: 'setDie', value: v });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.phase]);

  const cur = state.players[state.current];
  const phase = state.phase;
  const remainingGame = state.endsAt !== null ? state.endsAt - now : 0;
  const boardOwners = state.owners;
  const highlightRing = phase.k === 'ask_buy' ? ring.findIndex((f) => f.id === phase.townId) : null;

  const rollMove = () => die.roll(6, (v) => dispatch({ type: 'roll', value: v }));
  const rollEvent = () => die.roll(12, (v) => dispatch({ type: 'eventDraw', die12: v }));

  const lastLog = state.log.slice(-6).reverse();

  return (
    <div className="game">
      <header className="game-top">
        <div className="game-title">
          <strong>Mathe-Monopoly</strong>
          {setup.matchId && <span className="badge">Ligaspiel</span>}
        </div>
        <div className={`game-clock ${remainingGame < 60000 ? 'clock-urgent' : ''}`} aria-label="Restzeit des Spiels">
          ⏱ {state.endsAt !== null ? fmt(remainingGame) : '--:--'}
        </div>
        <button className="btn btn-ghost btn-small" onClick={() => setConfirmExit(true)}>Beenden</button>
      </header>

      <main className="game-main">
        <Board
          players={state.players}
          owners={boardOwners}
          current={state.current}
          shownPos={shownPos}
          highlightRing={highlightRing}
        />

        <section className="turn-bar" aria-live="polite">
          {phase.k === 'over' ? (
            <strong>Spiel beendet</strong>
          ) : (
            <>
              <span className="turn-name" style={{ color: 'var(--ink)' }}>
                Am Zug: <strong>{cur?.name}</strong>
              </span>
              <span className="turn-status">{statusText(state)}</span>
            </>
          )}
          <div className="turn-actions">
            {phase.k === 'await_roll' && (
              <div className="roll-area">
                <Die value={die.face} rolling={die.busy} />
                <button className="btn btn-primary btn-big" onClick={rollMove} disabled={die.busy}>
                  {die.busy ? 'Würfelt …' : 'Würfeln'}
                </button>
              </div>
            )}
          </div>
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

      {phase.k === 'ask_buy' && (
        <Overlay label="Ort erkaufen">
          <span className="eyebrow">Freies Feld</span>
          <h2 className="title-sm">{townById(phase.townId).name} erkaufen?</h2>
          <p>
            Dafür musst du eine Aufgabe in {state.questionMs / 1000} Sekunden lösen.
            Gelingt es nicht, verlierst du 1 Leben. Der nächste Besucher darf es dann versuchen.
          </p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => dispatch({ type: 'chooseBuy', accept: true })}>
              Ja, Aufgabe lösen
            </button>
            <button className="btn btn-ghost" onClick={() => dispatch({ type: 'chooseBuy', accept: false })}>
              Nein, weiter
            </button>
          </div>
        </Overlay>
      )}

      {phase.k === 'question' && phase.q.die !== null && (
        <QuestionModal
          key={`${phase.q.townId}-${phase.q.answered}-${phase.q.die}`}
          q={phase.q}
          aufgabe={aufgabeById(state.deck[phase.q.townId][phase.q.die - 1])}
          questionMs={state.questionMs}
          playerName={cur.name}
          onResult={(r: AnswerResult) => dispatch({ type: 'answer', result: r })}
        />
      )}

      {phase.k === 'question' && phase.q.die === null && (
        <Overlay label="Fragenwürfel">
          <span className="eyebrow">Fragenwürfel</span>
          <h2 className="title-sm">Welche Aufgabe?</h2>
          <Die value={die.face} rolling={true} />
        </Overlay>
      )}

      {phase.k === 'event_draw' && (
        <EventDrawModal face={die.face} busy={die.busy} onRoll={rollEvent} />
      )}

      {phase.k === 'event' && (
        <EventResultModal text={phase.event.text} onApply={() => dispatch({ type: 'applyEvent' })} />
      )}

      {confirmExit && (
        <Overlay label="Spiel beenden">
          <h2 className="title-sm">Spiel abbrechen?</h2>
          <p>
            {setup.matchId
              ? 'Das Ligaspiel bleibt offen und kann später neu gestartet werden.'
              : 'Der Spielstand geht verloren.'}
          </p>
          <div className="btn-row">
            <button
              className="btn btn-bad"
              onClick={() => {
                remove(KEY_ACTIVE);
                onExit();
              }}
            >
              Abbrechen
            </button>
            <button className="btn btn-ghost" onClick={() => setConfirmExit(false)}>Weiterspielen</button>
          </div>
        </Overlay>
      )}

      {phase.k === 'over' && (
        <EndScreen state={state} isMatch={!!setup.matchId} onExit={onExit} />
      )}
    </div>
  );
}

function statusText(s: GameState): string {
  const ph = s.phase;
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

function EndScreen({ state, isMatch, onExit }: { state: GameState; isMatch: boolean; onExit: () => void }) {
  const ranking = [...state.players].sort((a, b) => b.lives - a.lives || b.correct - a.correct);
  const winners = state.winnerIds.map((id) => state.players[id]);
  const draw = winners.length > 1;
  return (
    <Overlay label="Spielende">
      <span className="eyebrow">Zeit ist um</span>
      <h2 className="title-sm">
        {draw ? 'Unentschieden!' : `${winners[0]?.name ?? ''} gewinnt!`}
      </h2>
      {!draw && <div className="confetti" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.12}s`, background: ['#f5b400', '#e53935', '#43a047', '#29b6f6', '#8e24aa'][i % 5] }} />)}</div>}
      <table className="rank-table">
        <thead>
          <tr><th>Spieler</th><th>Leben</th><th>✓</th><th>✗</th></tr>
        </thead>
        <tbody>
          {ranking.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.lives}</td>
              <td>{p.correct}</td>
              <td>{p.wrong}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">
        Gewonnen hat, wer am Ende die meisten Leben besitzt.
        {isMatch && ' Das Ergebnis wurde in die Liga übernommen.'}
      </p>
      <button className="btn btn-primary" onClick={onExit}>
        {isMatch ? 'Zur Liga' : 'Zum Start'}
      </button>
    </Overlay>
  );
}


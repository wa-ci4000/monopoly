import { useCallback, useEffect, useState } from 'react';
import { pvp, type PvpView, type Session } from '../lib/api';
import { aufgabeById } from '../data/aufgaben';
import { Board } from '../components/Board';
import { PlayerPanel } from '../components/PlayerPanel';
import { QuestionModal, type AnswerResult } from '../components/QuestionModal';
import { Overlay } from '../components/Overlay';
import { Timer } from '../components/Timer';
import { Confetti } from '../components/Fx';
import type { GameState } from '../engine/game';

const ROLL_MS = 15000;
const PAUSE_CHOICES = [1, 2, 5, 10];

/** Spiel gegen Mitspieler. Der Stand kommt vom Server; dieses Gerät schickt nur Absichten. */
export function PvpGame({ id, session, onExit }: { id: string; session: Session; onExit: () => void }) {
  const [m, setM] = useState<PvpView | null>(null);
  const [offset, setOffset] = useState(0); // Serverzeit minus Gerätezeit
  const [now, setNow] = useState(Date.now());
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [askLeave, setAskLeave] = useState(false);
  const [askPause, setAskPause] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await pvp.get(id);
      setOffset(r.match.serverNow - Date.now());
      setM(r.match);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  }, [id]);

  useEffect(() => {
    void load();
    const poll = window.setInterval(() => void load(), 1000);
    const clock = window.setInterval(() => setNow(Date.now()), 250);
    return () => {
      window.clearInterval(poll);
      window.clearInterval(clock);
    };
  }, [load]);

  const serverNow = now + offset;
  const send = async (body: { type: string; accept?: boolean; text?: string }) => {
    if (busy) return;
    setBusy(true);
    try {
      setM((await pvp.action(id, body)).match);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
      void load();
    } finally {
      setBusy(false);
    }
  };

  if (!m || !m.engine) {
    return (
      <div className="screen">
        <h2>Spiel</h2>
        {error ? <p className="bad">{error}</p> : <p className="muted">Lade …</p>}
        <button className="btn btn-ghost" onClick={onExit}>Zurück</button>
      </div>
    );
  }

  const eng: GameState = m.engine;
  const you = m.you;
  const me = you !== null ? eng.players[you] : null;
  const myTurn = you !== null && eng.current === you && !me?.out && m.status === 'running';
  const cur = eng.players[eng.current];
  const phase = eng.phase;
  const secondsLeft = m.deadline != null ? Math.max(0, m.deadline - serverNow) : null;
  const pausedNow = m.pause && serverNow < m.pause.resumeAt;
  const pauseCountdown = m.pause && serverNow < m.pause.until ? m.pause.until - serverNow : null;
  const requestForMe = m.pauseRequest && m.pauseRequest.pending.includes(session.user.id);
  const requestFromMe = m.pauseRequest && m.pauseRequest.from === session.user.id;
  const twoPlayers = m.seats.length === 2;

  return (
    <div className="game">
      <header className="game-top">
        <div className="game-title"><strong>PvP-Spiel</strong><span className="badge">Online</span></div>
        <div className="game-clock" aria-label="Restzeit">⏱ {eng.endsAt ? fmt(eng.endsAt - serverNow) : '--:--'}</div>
        <div className="btn-row game-top-actions">
          {m.status === 'running' && !m.pause && !m.pauseRequest && (
            <button className="btn btn-ghost btn-small" onClick={() => setAskPause(true)}>⏸ Pause</button>
          )}
          {m.status === 'running' && (
            <button className="btn btn-bad btn-small" onClick={() => setAskLeave(true)}>Verlassen</button>
          )}
        </div>
      </header>

      <main className="game-main">
        <div className="board-wrap">
          <Board players={eng.players} owners={eng.owners} current={eng.current} shownPos={null} step={0} />
        </div>

        <section className="turn-bar" aria-live="polite">
          {m.status === 'over' ? (
            <strong>Spiel beendet</strong>
          ) : (
            <>
              <span className="turn-name">Am Zug: <strong>{cur?.name}</strong>{myTurn && <span className="badge badge-ai">Du</span>}</span>
              <span className="turn-status">{statusText(phase.k, myTurn, cur?.name ?? '')}</span>
            </>
          )}
          {myTurn && phase.k === 'await_roll' && (
            <div className="roll-area">
              {secondsLeft != null && <Timer remaining={secondsLeft} total={ROLL_MS} />}
              <button className="btn btn-primary btn-big" disabled={busy || !!pausedNow} onClick={() => send({ type: 'roll' })}>
                Würfeln{secondsLeft != null ? ` (${Math.ceil(secondsLeft / 1000)} s)` : ''}
              </button>
            </div>
          )}
          {!myTurn && phase.k === 'await_roll' && secondsLeft != null && (
            <div className="roll-area"><Timer remaining={secondsLeft} total={ROLL_MS} /></div>
          )}
        </section>

        <section className="players-grid">
          {eng.players.map((p) => (
            <PlayerPanel key={p.id} state={eng} playerId={p.id} active={p.id === eng.current && m.status === 'running'} />
          ))}
        </section>
      </main>

      {myTurn && phase.k === 'ask_buy' && (
        <Overlay label="Ort erkaufen">
          <h2 className="title-sm">Ort erkaufen?</h2>
          <p>Dafür löst du eine Aufgabe. Gelingt es nicht, verlierst du 1 Leben.</p>
          <div className="btn-row">
            <button className="btn btn-primary" disabled={busy} onClick={() => send({ type: 'chooseBuy', accept: true })}>Ja</button>
            <button className="btn btn-ghost" disabled={busy} onClick={() => send({ type: 'chooseBuy', accept: false })}>Nein</button>
          </div>
        </Overlay>
      )}

      {myTurn && phase.k === 'question' && phase.q.aufgabeId && (
        <QuestionModal
          key={`${phase.q.townId}-${phase.q.answered}-${phase.q.aufgabeId}`}
          q={phase.q}
          aufgabe={aufgabeById(phase.q.aufgabeId)}
          questionMs={m.questionMs}
          playerName={cur?.name ?? ''}
          onResult={(r: AnswerResult, text: string) => {
            // Zeitablauf meldet der Server selbst; sonst die Antwort schicken
            if (r !== 'timeout') void send({ type: 'answer', text });
          }}
        />
      )}

      {myTurn && phase.k === 'event_draw' && (
        <Overlay label="Ereignisfeld">
          <h2 className="title-sm">Ereignisfeld</h2>
          <button className="btn btn-primary btn-big" disabled={busy} onClick={() => send({ type: 'eventDraw' })}>Ereignis ziehen</button>
        </Overlay>
      )}
      {myTurn && phase.k === 'event' && (
        <Overlay label="Ereigniskarte">
          <p className="event-text">{phase.event.text}</p>
          <button className="btn btn-primary" disabled={busy} onClick={() => send({ type: 'applyEvent' })}>Übernehmen</button>
        </Overlay>
      )}

      {requestForMe && m.pauseRequest && (
        <Overlay label="Pausenanfrage">
          <h2 className="title-sm">⏸ Pause?</h2>
          <p>{m.seats.find((s) => s.userId === m.pauseRequest!.from)?.name} bittet um eine Pause von {m.pauseRequest.minutes} Minuten.</p>
          <div className="btn-row">
            <button className="btn btn-good" onClick={async () => { setM((await pvp.pauseRespond(id, true)).match); }}>Ja</button>
            <button className="btn btn-ghost" onClick={async () => { setM((await pvp.pauseRespond(id, false)).match); }}>Nein</button>
          </div>
        </Overlay>
      )}
      {requestFromMe && <div className="pvp-note">Pausenanfrage gesendet – warte auf Antwort …</div>}

      {m.pause && pausedNow && (
        <Overlay label="Pause">
          <h2 className="title-sm">⏸ Pause</h2>
          {pauseCountdown != null && pauseCountdown > 0 ? (
            <p>Noch <strong>{fmt(pauseCountdown)}</strong> Pause.</p>
          ) : (
            <p>Gleich geht es weiter in <strong>{Math.ceil((m.pause.resumeAt - serverNow) / 1000)}</strong> …</p>
          )}
        </Overlay>
      )}

      {askPause && (
        <Overlay label="Pause anfragen">
          <h2 className="title-sm">Pause anfragen</h2>
          <p>Wie lange soll die Pause sein? Der Mitspieler muss zustimmen.</p>
          <div className="btn-row">
            {PAUSE_CHOICES.map((min) => (
              <button
                key={min}
                className="btn btn-secondary"
                onClick={async () => {
                  setAskPause(false);
                  try {
                    setM((await pvp.pauseRequest(id, min)).match);
                  } catch (e) {
                    setError((e as Error).message);
                  }
                }}
              >
                {min} Min.
              </button>
            ))}
          </div>
          <button className="btn btn-ghost" onClick={() => setAskPause(false)}>Abbrechen</button>
        </Overlay>
      )}

      {askLeave && (
        <Overlay label="Spiel verlassen">
          <h2 className="title-sm">⚠️ Spiel verlassen?</h2>
          <p>
            {twoPlayers
              ? 'Wenn du jetzt verlässt, wird das Spiel mit 3:0 für deinen Gegner gewertet.'
              : 'Wenn du jetzt verlässt, verlierst du dieses Spiel. Die anderen spielen weiter.'}
          </p>
          <div className="btn-row">
            <button className="btn btn-bad" onClick={async () => { await pvp.leave(id); onExit(); }}>Ja, verlassen</button>
            <button className="btn btn-ghost" onClick={() => setAskLeave(false)}>Weiterspielen</button>
          </div>
        </Overlay>
      )}

      {m.status === 'over' && m.result && (
        <Overlay label="Spielende">
          <Confetti burst={m.id} count={50} />
          <span className="eyebrow">Spielende</span>
          <h2 className="title-sm">{m.result.winnerIds.includes(session.user.id) ? '🏆 Du hast gewonnen!' : 'Spiel beendet'}</h2>
          <p className="muted small">{m.result.reason}</p>
          <table className="rank-table">
            <tbody>
              {m.result.lives.map((l) => (
                <tr key={l.userId}><td>{l.name}</td><td>{l.lives} Leben</td></tr>
              ))}
            </tbody>
          </table>
          <button className="btn btn-primary" onClick={onExit}>Zurück</button>
        </Overlay>
      )}

      {error && <div className="pvp-error">{error}</div>}
    </div>
  );
}

function statusText(k: string, myTurn: boolean, name: string): string {
  if (myTurn) {
    return ({ await_roll: 'Du bist dran: würfeln.', moving: 'Figur bewegt sich …', ask_buy: 'Möchtest du kaufen?', question: 'Löse die Aufgabe.', event_draw: 'Ereignisfeld!', event: 'Ereigniskarte.', over: '' } as Record<string, string>)[k] ?? '';
  }
  return ({ await_roll: `${name} würfelt …`, moving: 'Figur bewegt sich …', ask_buy: `${name} überlegt …`, question: `${name} löst eine Aufgabe …`, event_draw: `${name} zieht ein Ereignis …`, event: `${name} liest eine Ereigniskarte …`, over: '' } as Record<string, string>)[k] ?? '';
}

function fmt(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

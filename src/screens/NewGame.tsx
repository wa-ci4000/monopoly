import { useState } from 'react';
import { PLAYER_COLORS, type GameSetup } from '../lib/store';
import { themen as alleThemen } from '../data/aufgaben';
import { ThemenAuswahl } from '../components/ThemenAuswahl';

interface Props {
  onStart: (setup: GameSetup) => void;
  onBack: () => void;
}

const GAME_MINUTES = [10, 15, 20, 25, 30];
const QUESTION_SECONDS = [30, 45, 60, 90];

export function NewGame({ onStart, onBack }: Props) {
  const [count, setCount] = useState(2);
  const [names, setNames] = useState(['Spieler 1', 'Spieler 2', 'Spieler 3', 'Spieler 4']);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(60);
  const [themenSel, setThemenSel] = useState<string[]>(alleThemen.map((t) => t.thema));

  const valid = names.slice(0, count).every((n) => n.trim().length > 0) && themenSel.length > 0;

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>Neues Spiel</h2>
      </header>

      <section className="panel">
        <h3>Spieler</h3>
        <div className="segmented" role="radiogroup" aria-label="Anzahl Spieler">
          {[2, 3, 4].map((n) => (
            <button key={n} className={n === count ? 'seg seg-on' : 'seg'} onClick={() => setCount(n)}>
              {n} Spieler
            </button>
          ))}
        </div>
        {names.slice(0, count).map((name, i) => (
          <label key={i} className="field">
            <span className="dot" style={{ background: PLAYER_COLORS[i] }} />
            <input
              value={name}
              maxLength={16}
              onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
              aria-label={`Name von Spieler ${i + 1}`}
            />
          </label>
        ))}
      </section>

      <ThemenAuswahl value={themenSel} onChange={setThemenSel} />

      <section className="panel">
        <h3>Zeitlimit</h3>
        <label className="field-row">
          <span>Spielzeit</span>
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {GAME_MINUTES.map((m) => <option key={m} value={m}>{m} Minuten</option>)}
          </select>
        </label>
        <label className="field-row">
          <span>Zeit pro Aufgabe</span>
          <select value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}>
            {QUESTION_SECONDS.map((s) => <option key={s} value={s}>{s} Sekunden</option>)}
          </select>
        </label>
      </section>

      <button
        className="btn btn-primary btn-big"
        disabled={!valid}
        onClick={() =>
          onStart({
            players: names.slice(0, count).map((n, i) => ({ name: n.trim(), color: PLAYER_COLORS[i] })),
            durationMs: minutes * 60_000,
            questionMs: seconds * 1000,
            themen: themenSel,
          })
        }
      >
        Spiel starten
      </button>
    </div>
  );
}

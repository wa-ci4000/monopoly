import { useState } from 'react';
import { PLAYER_COLORS, type GameSetup } from '../lib/store';
import { themen as alleThemen } from '../data/aufgaben';
import { ThemenAuswahl } from '../components/ThemenAuswahl';
import { getProfile } from '../lib/profile';

interface Props {
  onStart: (setup: GameSetup) => void;
  onBack: () => void;
}

const GAME_MINUTES = [10, 15, 20, 25, 30];
const QUESTION_SECONDS = [30, 45, 60, 90];

export function NewGame({ onStart, onBack }: Props) {
  const [count, setCount] = useState(2);
  const [names, setNames] = useState([getProfile()?.name ?? 'Spieler 1', 'Computer', 'Spieler 3', 'Spieler 4']);
  const [ai, setAi] = useState([false, true, false, false]);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(60);
  const [themenSel, setThemenSel] = useState<string[]>(alleThemen.map((t) => t.thema));

  const slots = Array.from({ length: count }, (_, i) => i);
  const humans = slots.filter((i) => !ai[i]).length;
  const valid = slots.every((i) => names[i].trim().length > 0) && themenSel.length > 0 && humans >= 1;

  const toggleAi = (i: number) => {
    setAi(ai.map((v, j) => (j === i ? !v : v)));
    // Standardname anpassen, solange er noch dem Muster entspricht
    setNames(names.map((n, j) => {
      if (j !== i) return n;
      if (/^(Spieler \d|Computer)$/.test(n)) return ai[i] ? `Spieler ${i + 1}` : 'Computer';
      return n;
    }));
  };

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>Neues Spiel</h2>
      </header>

      <section className="panel">
        <h3>Mitspieler</h3>
        <div className="segmented" role="radiogroup" aria-label="Anzahl Mitspieler">
          {[2, 3, 4].map((n) => (
            <button key={n} className={n === count ? 'seg seg-on' : 'seg'} onClick={() => setCount(n)}>{n} Spieler</button>
          ))}
        </div>
        {slots.map((i) => (
          <div key={i} className="player-slot">
            <span className="dot" style={{ background: PLAYER_COLORS[i] }} />
            <input
              value={names[i]}
              maxLength={16}
              onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
              aria-label={`Name von Spieler ${i + 1}`}
              disabled={false}
            />
            <button
              type="button"
              className={`btn btn-small ${ai[i] ? 'btn-secondary' : 'btn-ghost'}`}
              onClick={() => toggleAi(i)}
              aria-pressed={ai[i]}
            >
              {ai[i] ? '🤖 Computer' : '👤 Mensch'}
            </button>
          </div>
        ))}
        {humans === 0 && <p className="bad small">Mindestens ein Spieler muss ein Mensch sein.</p>}
        <p className="muted small">Der Computer würfelt, kauft Orte und löst Aufgaben selbst.</p>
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
            players: slots.map((i) => ({ name: names[i].trim(), color: PLAYER_COLORS[i], ai: ai[i] })),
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

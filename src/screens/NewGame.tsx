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
/** Zeit für eine Aufgabe: höchstens 60 Sekunden */
const ANSWER_SECONDS = [30, 45, 60];

/** CPU-Spiel: der eigene Spieler gegen 1 bis 3 Computergegner. */
export function NewGame({ onStart, onBack }: Props) {
  const me = getProfile()?.name ?? 'Spieler';
  const [count, setCount] = useState(2); // Gesamtzahl Spieler inkl. mir
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(60);
  const [themenSel, setThemenSel] = useState<string[]>(alleThemen.map((t) => t.thema));

  const valid = themenSel.length > 0;

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>🤖 CPU-Spiel</h2>
      </header>

      <section className="panel">
        <h3>Wie viele Spieler?</h3>
        <p className="muted small">Du spielst mit {me}. Dazu kommen Computergegner.</p>
        <div className="segmented" role="radiogroup" aria-label="Anzahl Spieler">
          {[2, 3, 4].map((n) => (
            <button key={n} className={n === count ? 'seg seg-on' : 'seg'} onClick={() => setCount(n)}>
              {n} Spieler
              <small className="seg-sub">{n - 1} CPU</small>
            </button>
          ))}
        </div>
        <div className="cpu-preview" aria-label="Mitspieler">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} className="cpu-chip" style={{ borderColor: PLAYER_COLORS[i] }}>
              {i === 0 ? `👤 ${me}` : `🤖 Computer ${i}`}
            </span>
          ))}
        </div>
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
          <span>Zeit für eine Aufgabe</span>
          <select value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}>
            {ANSWER_SECONDS.map((s) => <option key={s} value={s}>{s} Sekunden</option>)}
          </select>
        </label>
        <p className="muted small">Zum Würfeln hast du 15 Sekunden. Läuft die Zeit ab, ist der Nächste am Zug.</p>
      </section>

      <button
        className="btn btn-primary btn-big"
        disabled={!valid}
        onClick={() =>
          onStart({
            players: Array.from({ length: count }, (_, i) =>
              i === 0 ? { name: me, color: PLAYER_COLORS[0], ai: false } : { name: `Computer ${i}`, color: PLAYER_COLORS[i], ai: true },
            ),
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

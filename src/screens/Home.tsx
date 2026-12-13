import { useState } from 'react';
import { Rules } from '../components/Rules';
import { Tutorial } from '../components/Tutorial';
import { Figure } from '../components/Board';

/* Schwebende Symbole im Hintergrund (feste Positionen, damit sie nicht springen) */
const FLOATERS: { e: string; left: number; delay: number; dur: number; size: number }[] = [
  { e: '🎲', left: 6, delay: 0, dur: 16, size: 2.4 },
  { e: '➕', left: 18, delay: 4, dur: 19, size: 2 },
  { e: 'π', left: 30, delay: 9, dur: 17, size: 2.6 },
  { e: '⭐', left: 44, delay: 2, dur: 14, size: 2.2 },
  { e: '√', left: 58, delay: 7, dur: 20, size: 2.6 },
  { e: '💰', left: 70, delay: 11, dur: 18, size: 2.3 },
  { e: '%', left: 82, delay: 5, dur: 15, size: 2.4 },
  { e: '🏆', left: 92, delay: 13, dur: 21, size: 2.2 },
];

interface Props {
  onNew: () => void;
  onLeague: () => void;
  onOnline: () => void;
  onResume?: () => void;
  leagueName?: string;
}

export function Home({ onNew, onLeague, onOnline, onResume, leagueName }: Props) {
  const [rules, setRules] = useState(false);
  const [tutorial, setTutorial] = useState(false);
  return (
    <div className="home">
      <div className="floaters" aria-hidden="true">
        {FLOATERS.map((f, i) => (
          <i key={i} style={{ left: `${f.left}%`, animationDelay: `-${f.delay}s`, animationDuration: `${f.dur}s`, fontSize: `${f.size}rem` }}>{f.e}</i>
        ))}
      </div>
      <div className="home-hero">
        <div className="home-badge">Mathe</div>
        <h1>Mathe-Monopoly</h1>
        <p>Rechnen, Terme und Begründen – jede richtige Antwort ist eine Straße wert.</p>
      </div>
      <div className="home-mascot" aria-hidden="true">
        <Figure kind="hat" color="#ff4fa3" size={130} />
      </div>
      <div className="home-actions">
        {onResume && (
          <button className="btn btn-primary btn-big" onClick={onResume}>▶ Laufendes Spiel fortsetzen</button>
        )}
        <button className="btn btn-primary btn-big" onClick={onNew}>Neues Spiel</button>
        <button className="btn btn-secondary btn-big" onClick={onLeague}>
          Liga{leagueName ? `: ${leagueName}` : ''}
        </button>
        <button className="btn btn-secondary btn-big" onClick={onOnline}>Online-Liga (geschlossen)</button>
        <button className="btn btn-secondary btn-big" onClick={() => setTutorial(true)}>📖 Anleitung (Tutorial)</button>
        <button className="btn btn-ghost" onClick={() => setRules(true)}>Spielregeln</button>
      </div>
      <footer className="muted small">Pass-and-Play auf einem Gerät · 2 bis 4 Spieler</footer>
      {rules && <Rules onClose={() => setRules(false)} />}
      {tutorial && <Tutorial onClose={() => setTutorial(false)} />}
    </div>
  );
}

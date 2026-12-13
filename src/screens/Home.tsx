import { useState } from 'react';
import { Rules } from '../components/Rules';
import { Tutorial } from '../components/Tutorial';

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
      <div className="home-hero">
        <div className="home-badge">Mathe</div>
        <h1>Mathe-Monopoly</h1>
        <p>Rechnen, Terme und Begründen – jede richtige Antwort ist eine Straße wert.</p>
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

import { Figure } from './Board';

/* Kurze Vollbild-Szenen, wenn eine Figur auf Gefängnis oder Frei Parken landet. */
export function Scene({ kind }: { kind: 'jail' | 'free' }) {
  if (kind === 'jail') {
    return (
      <div className="scene scene-jail" aria-hidden="true">
        <div className="scene-lights" />
        <div className="scene-card">
          <div className="scene-siren">🚨</div>
          <div className="scene-title">Ab ins Gefängnis!</div>
          <div className="scene-bars">
            {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.08}s` }} />)}
          </div>
          <div className="scene-sub">Nur zu Besuch – keine Wirkung</div>
        </div>
      </div>
    );
  }
  return (
    <div className="scene scene-free" aria-hidden="true">
      <div className="scene-road" />
      <div className="scene-car"><Figure kind="car" color="#ff4fa3" size={150} /></div>
      <div className="scene-card scene-card-free">
        <div className="scene-title">🅿️ Frei Parken!</div>
        <div className="scene-sub">Pause – du bist sicher geparkt</div>
      </div>
    </div>
  );
}

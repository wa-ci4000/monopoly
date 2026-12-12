import { Overlay } from './Overlay';
import { Die } from './useDie';

/** Ereignisfeld: 12 Felder, ein Wurf wählt das Ereignis. */
export function EventDrawModal({ face, busy, onRoll }: { face: number; busy: boolean; onRoll: () => void }) {
  return (
    <Overlay label="Ereignisfeld">
      <h2 className="title-sm">Ereignisfeld</h2>
      <div className="event-grid">
        {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
          <span key={n} className={`event-tile ${busy && face === n ? 'event-tile-hit' : ''}`}>{n}</span>
        ))}
      </div>
      <div className="event-dice">
        <Die value={face} rolling={busy} sides={12} />
      </div>
      <button className="btn btn-primary" onClick={onRoll} disabled={busy}>
        {busy ? 'Würfelt …' : 'Ereignis ziehen'}
      </button>
    </Overlay>
  );
}

export function EventResultModal({ text, onApply }: { text: string; onApply: () => void }) {
  return (
    <Overlay label="Ereigniskarte">
      <span className="eyebrow">Ereigniskarte</span>
      <p className="event-text">{text}</p>
      <button className="btn btn-primary" onClick={onApply}>Übernehmen</button>
    </Overlay>
  );
}


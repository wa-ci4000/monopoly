import { useState } from 'react';

/**
 * PvP-Spiel gegen andere Spieler. Dieser Modus braucht einen Server, der Züge für beide Geräte
 * synchronisiert. Dieser Teil ist noch nicht gebaut, deshalb ist der Knopf gesperrt.
 */
export function PvpScreen({ onBack }: { onBack: () => void }) {
  const [count, setCount] = useState(2);
  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>🌐 PvP-Spiel</h2>
      </header>
      <section className="panel">
        <h3>Gegen andere Spieler</h3>
        <p>Du suchst online bis zu drei Gegner. Wer ein Spiel startet, wartet auf die Mitspieler. Jeder spielt nur mit seinem eigenen Konto und auf seinem eigenen Gerät.</p>
        <div className="segmented" role="radiogroup" aria-label="Anzahl Spieler">
          {[2, 3, 4].map((n) => (
            <button key={n} className={n === count ? 'seg seg-on' : 'seg'} onClick={() => setCount(n)}>{n} Spieler</button>
          ))}
        </div>
        <button className="btn btn-ghost btn-big" disabled>Gegner suchen (kommt als Nächstes)</button>
        <p className="muted small">Der Online-Mehrspielermodus braucht eine Erweiterung des Liga-Servers. Der nächste Schritt ist, Einladungen, Bestätigungen, Pausen und das Verlassen eines Spiels umzusetzen.</p>
      </section>
    </div>
  );
}

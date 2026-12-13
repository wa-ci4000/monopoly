import { KAPITEL, themen as alleThemen, anzahlFuer } from '../data/aufgaben';

/** Optik je Kapitel (Römische Ziffer bestimmt Symbol und Farbe). */
const LOOK: Record<string, { emoji: string; color: string; dark: string }> = {
  I: { emoji: '💶', color: '#ffb300', dark: '#b87a00' },
  II: { emoji: '➕', color: '#43a047', dark: '#2a6b2e' },
  III: { emoji: '🔤', color: '#8e24aa', dark: '#5c1a70' },
  IV: { emoji: '📐', color: '#1e88e5', dark: '#0d4f8c' },
  V: { emoji: '🎲', color: '#e53935', dark: '#9c1f1f' },
  VI: { emoji: '📈', color: '#00897b', dark: '#005f56' },
};

function lookOf(kapitel: string) {
  const nr = kapitel.split('.')[0];
  return LOOK[nr] ?? { emoji: '📘', color: '#78909c', dark: '#455a64' };
}

function titleOf(kapitel: string): string {
  return kapitel.replace(/^[IVX]+\.\s*/, '');
}

/** Themenauswahl: bunte Karten je Kapitel, Unterthemen als große Kacheln. */
export function ThemenAuswahl({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const alle = alleThemen.map((t) => t.thema);
  const gesamt = anzahlFuer(value);
  return (
    <section className="panel themen" aria-label="Themenauswahl">
      <div className="themen-head">
        <div>
          <h3>Welche Themen üben wir?</h3>
          <p className="muted small">Tippe auf ein Kapitel, um alle Aufgaben daraus zu wählen.</p>
        </div>
      </div>
      <div className="themen-global">
        <button className="btn btn-primary btn-small" onClick={() => onChange(alle)}>✔ Alle Themen</button>
        <button className="btn btn-ghost btn-small" onClick={() => onChange([])}>✖ Keine</button>
        <span className="themen-count" aria-live="polite">{gesamt} Aufgaben</span>
      </div>

      <div className="kap-grid">
        {KAPITEL.map((kap) => {
          const liste = alleThemen.filter((t) => t.kapitel === kap);
          const gewaehlt = liste.filter((t) => value.includes(t.thema)).length;
          const ganz = gewaehlt === liste.length;
          const look = lookOf(kap);
          const anz = liste.reduce((s, t) => s + t.anzahl, 0);
          return (
            <article key={kap} className="kap-card" style={{ ['--kc' as string]: look.color, ['--kd' as string]: look.dark } as React.CSSProperties}>
              <header className="kap-head">
                <span className="kap-emoji" aria-hidden="true">{look.emoji}</span>
                <div className="kap-title">
                  <strong>{kap.split('.')[0]}. {titleOf(kap)}</strong>
                  <small>{gewaehlt} von {liste.length} Themen · {anz} Aufgaben</small>
                </div>
              </header>
              <div className="kap-progress" aria-hidden="true">
                <span style={{ width: `${(gewaehlt / liste.length) * 100}%` }} />
              </div>
              <button
                type="button"
                className={`kap-all ${ganz ? 'kap-all-on' : ''}`}
                aria-pressed={ganz}
                onClick={() => {
                  const ohne = value.filter((x) => !liste.some((t) => t.thema === x));
                  onChange(ganz ? ohne : [...ohne, ...liste.map((t) => t.thema)]);
                }}
              >
                {ganz ? '✔ Ganzes Kapitel gewählt' : 'Ganzes Kapitel wählen'}
              </button>
              <div className="kap-chips">
                {liste.map((t) => {
                  const on = value.includes(t.thema);
                  return (
                    <button
                      key={t.thema}
                      type="button"
                      className={`chip-btn ${on ? 'chip-btn-on' : ''}`}
                      aria-pressed={on}
                      onClick={() => onChange(on ? value.filter((x) => x !== t.thema) : [...value, t.thema])}
                    >
                      <span className="chip-check" aria-hidden="true">{on ? '✔' : ''}</span>
                      {t.thema}
                      <small>{t.anzahl}</small>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
      {gesamt === 0 && <p className="bad small">Wähle mindestens ein Thema, sonst gibt es keine Aufgaben.</p>}
    </section>
  );
}

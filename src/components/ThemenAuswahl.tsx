import { KAPITEL, themen as alleThemen, anzahlFuer } from '../data/aufgaben';

/** Auswahl der Themen (Unterthemen je Leitidee). Ohne Auswahl kann man kein Spiel starten. */
export function ThemenAuswahl({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const alle = alleThemen.map((t) => t.thema);
  return (
    <section className="panel themen" aria-label="Themenauswahl">
      <div className="themen-head">
        <h3>Themen</h3>
        <div className="btn-row">
          <button className="btn btn-ghost btn-small" onClick={() => onChange(alle)}>Alle</button>
          <button className="btn btn-ghost btn-small" onClick={() => onChange([])}>Keine</button>
        </div>
      </div>
      {KAPITEL.map((kap) => {
        const liste = alleThemen.filter((t) => t.kapitel === kap);
        const gewaehlt = liste.filter((t) => value.includes(t.thema)).length;
        return (
          <details key={kap} className="thema-gruppe" open>
            <summary>
              {kap} <small className="muted">({gewaehlt}/{liste.length})</small>
            </summary>
            <button
              type="button"
              className="btn btn-ghost btn-small kapitel-toggle"
              onClick={() => {
                const ganz = gewaehlt === liste.length;
                const ohne = value.filter((x) => !liste.some((t) => t.thema === x));
                onChange(ganz ? ohne : [...ohne, ...liste.map((t) => t.thema)]);
              }}
            >
              {gewaehlt === liste.length ? 'Kapitel abwählen' : 'Ganzes Kapitel wählen'}
            </button>
            {liste.map((t) => (
              <label key={t.thema} className="check">
                <input
                  type="checkbox"
                  checked={value.includes(t.thema)}
                  onChange={(e) =>
                    onChange(e.target.checked ? [...value, t.thema] : value.filter((x) => x !== t.thema))
                  }
                />
                <span>{t.thema} <small className="muted">({t.anzahl})</small></span>
              </label>
            ))}
          </details>
        );
      })}
      <p className="muted small">Ausgewählt: {anzahlFuer(value)} Aufgaben</p>
    </section>
  );
}

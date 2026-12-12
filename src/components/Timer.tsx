/** Kreisförmige Zeitanzeige. remaining/total in Millisekunden. */
export function Timer({ remaining, total }: { remaining: number; total: number }) {
  const r = 22;
  const c = 2 * Math.PI * r;
  const frac = Math.max(0, Math.min(1, total > 0 ? remaining / total : 0));
  const sec = Math.ceil(remaining / 1000);
  const tone = frac > 0.5 ? 'ok' : frac > 0.2 ? 'warn' : 'danger';
  return (
    <div className={`timer timer-${tone}`} aria-label={`Restzeit ${sec} Sekunden`}>
      <svg viewBox="0 0 52 52" width="58" height="58">
        <circle cx="26" cy="26" r={r} className="timer-track" />
        <circle
          cx="26"
          cy="26"
          r={r}
          className="timer-bar"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - frac)}
          transform="rotate(-90 26 26)"
        />
      </svg>
      <span className="timer-text">{sec}</span>
    </div>
  );
}

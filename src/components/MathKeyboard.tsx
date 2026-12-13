/** Mathematische Tastatur: Zahlen, Rechenzeichen, Bruchstrich, Klammern, Variablen. */

const ROWS: string[][] = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['+', '−', '·', '/', '(', ')', '^', ',', '='],
  ['x', 'y', 'a', 'b', 'n', '.', ':'],
];

export function MathKeyboard({
  onKey,
  onBackspace,
  onEnter,
  enterDisabled,
}: {
  onKey: (k: string) => void;
  onBackspace: () => void;
  onEnter: () => void;
  enterDisabled: boolean;
}) {
  return (
    <div className="mkb" role="group" aria-label="Mathematische Tastatur">
      {ROWS.map((row, r) => (
        <div key={r} className="mkb-row">
          {row.map((k) => (
            <button
              key={k}
              type="button"
              className={`mkb-key ${/[0-9]/.test(k) ? 'mkb-digit' : ''}`}
              onClick={() => onKey(k)}
              aria-label={keyLabel(k)}
            >
              {k}
            </button>
          ))}
        </div>
      ))}
      <div className="mkb-row mkb-actions">
        <button type="button" className="mkb-key mkb-wide" onClick={() => onKey(' ')}>Leerzeichen</button>
        <button type="button" className="mkb-key mkb-wide" onClick={onBackspace} aria-label="Löschen">⌫ Löschen</button>
        <button type="button" className="mkb-key mkb-wide mkb-enter" onClick={onEnter} disabled={enterDisabled}>Prüfen ↵</button>
      </div>
    </div>
  );
}

function keyLabel(k: string): string {
  switch (k) {
    case '·': return 'mal';
    case '/': return 'Bruchstrich';
    case '−': return 'minus';
    case '^': return 'Hochzahl';
    case ':': return 'geteilt';
    default: return k;
  }
}

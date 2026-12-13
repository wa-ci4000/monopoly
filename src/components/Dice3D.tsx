/** 3D-Würfel: rollt über das Spielbrett und landet auf dem gewürfelten Augenbild. */

const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

/** Drehung, die die Seite mit dem Augenwert zum Betrachter dreht. */
const ORIENT: Record<number, string> = {
  1: 'rotateX(0deg) rotateY(0deg)',
  2: 'rotateX(-90deg) rotateY(0deg)',
  3: 'rotateX(0deg) rotateY(-90deg)',
  4: 'rotateX(0deg) rotateY(90deg)',
  5: 'rotateX(90deg) rotateY(0deg)',
  6: 'rotateX(0deg) rotateY(180deg)',
};

// Seite -> Augenwert (Gegenseiten ergeben 7)
const FACES: { value: number; transform: string }[] = [
  { value: 1, transform: 'translateZ(var(--half))' },
  { value: 6, transform: 'rotateY(180deg) translateZ(var(--half))' },
  { value: 3, transform: 'rotateY(90deg) translateZ(var(--half))' },
  { value: 4, transform: 'rotateY(-90deg) translateZ(var(--half))' },
  { value: 2, transform: 'rotateX(90deg) translateZ(var(--half))' },
  { value: 5, transform: 'rotateX(-90deg) translateZ(var(--half))' },
];

export function Dice3D({ value, rolling, size = 84 }: { value: number; rolling: boolean; size?: number }) {
  const style = { ['--size' as string]: `${size}px`, ['--half' as string]: `${size / 2}px` } as React.CSSProperties;
  return (
    <div className="dice3d-scene" style={style} aria-label={`Würfel zeigt ${value}`}>
      <div className={`dice3d ${rolling ? 'dice3d-rolling' : ''}`} style={{ transform: rolling ? undefined : ORIENT[value] }}>
        {FACES.map((f) => (
          <div key={f.value} className="dice3d-face" style={{ transform: f.transform }}>
            {Array.from({ length: 9 }, (_, i) => (
              <span key={i} className="pip-cell">{PIPS[f.value].includes(i) && <i className="pip" />}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

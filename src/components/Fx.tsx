import { useMemo } from 'react';

/* Effekte für Freude und Rückmeldung: Konfetti, Sterne und Belohnungs-Popups. */

const CONFETTI_COLORS = ['#ff4fa3', '#ffd21f', '#2ee07a', '#22d3ee', '#7c4dff', '#ff8a00'];

/** Konfettiregen. Mit wechselndem `burst`-Schlüssel wird er neu gestartet. */
export function Confetti({ burst, count = 46 }: { burst: number | string; count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.35,
        dur: 1.6 + Math.random() * 1.2,
        drift: (Math.random() - 0.5) * 220,
        spin: 360 + Math.random() * 720,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        shape: i % 3 === 0 ? 'round' : i % 3 === 1 ? 'strip' : 'square',
      })),
    // neue Zufallswerte bei jedem Auslösen
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burst, count],
  );
  return (
    <div className="confetti-layer" aria-hidden="true" key={String(burst)}>
      {pieces.map((p, i) => (
        <i
          key={i}
          className={`cf cf-${p.shape}`}
          style={{
            left: `${p.left}%`,
            background: p.color,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            ['--drift' as string]: `${p.drift}px`,
            ['--spin' as string]: `${p.spin}deg`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

/** Kurzer Sternen-Ausbruch um die Mitte eines Elements. */
export function Sparkles({ burst }: { burst: number | string }) {
  return (
    <span className="sparkles" key={String(burst)} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <i key={i} style={{ ['--a' as string]: `${i * 45}deg` } as React.CSSProperties}>✦</i>
      ))}
    </span>
  );
}

/** Schwebender Text, z. B. „+1 ❤“ oder „−1 ❤“. */
export function FloatText({ text, tone, burst }: { text: string; tone: 'good' | 'bad' | 'info'; burst: number | string }) {
  return (
    <span key={String(burst)} className={`float-text float-${tone}`} aria-hidden="true">{text}</span>
  );
}

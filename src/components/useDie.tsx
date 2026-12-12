import { useCallback, useRef, useState } from 'react';

/** Würfel-Animation: zeigt schnell wechselnde Seiten und liefert am Ende den Wert. */
export function useDie() {
  const [face, setFace] = useState(1);
  const [busy, setBusy] = useState(false);
  const timers = useRef<number[]>([]);

  const roll = useCallback((sides: number, onDone: (value: number) => void) => {
    setBusy(true);
    const iv = window.setInterval(() => setFace(1 + Math.floor(Math.random() * sides)), 80);
    const done = window.setTimeout(() => {
      window.clearInterval(iv);
      const v = 1 + Math.floor(Math.random() * sides);
      setFace(v);
      setBusy(false);
      onDone(v);
    }, 720);
    timers.current.push(iv, done);
  }, []);

  return { face, busy, roll };
}

/** Sichtbarer Würfel mit Augen-Symbol bzw. Zahl. */
export function Die({ value, rolling, sides = 6 }: { value: number; rolling: boolean; sides?: number }) {
  return (
    <div className={`die ${rolling ? 'die-rolling' : 'die-landed'}`} aria-label={`Würfel: ${value}`}>
      <span>{value}</span>
      {sides === 6 && <small className="die-sides">1–6</small>}
    </div>
  );
}

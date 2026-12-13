import { useEffect, useRef, useState } from 'react';
import { Overlay } from './Overlay';
import { Figure } from './Board';
import { Dice3D } from './Dice3D';

/* ------------------------------------------------------------------ *
 * Anleitung als kurze Demo: ein kleines Spielbrett, auf dem die Szenen
 * tatsächlich ablaufen (Würfeln, Ziehen, Los, Kauf, Miete, Sonderfelder).
 * ------------------------------------------------------------------ */

// Mini-Brett: 8 Felder im Kreis, dargestellt als 4 × 2 Raster
const CELLS: { name: string; kind: 'los' | 'town' | 'event' | 'free' | 'jail' | 'goto'; icon?: string; color?: string; row: number; col: number }[] = [
  { name: 'Los', kind: 'los', icon: '🏁', row: 0, col: 0 },
  { name: 'Zimmern', kind: 'town', color: '#fb8c00', row: 0, col: 1 },
  { name: 'Ereignis', kind: 'event', icon: '❓', row: 0, col: 2 },
  { name: 'Ins Gefängnis', kind: 'goto', icon: '👮', row: 0, col: 3 },
  { name: 'Mutlangen', kind: 'town', color: '#8e24aa', row: 1, col: 3 },
  { name: 'Gefängnis', kind: 'jail', icon: '🔒', row: 1, col: 2 },
  { name: 'Frei Parken', kind: 'free', icon: '🅿️', row: 1, col: 1 },
  { name: 'Alfdorf', kind: 'town', color: '#29b6f6', row: 1, col: 0 },
];
const COLS = 4;
const ROWS = 2;

type Who = 'p' | 'c';
interface Quest { text: string; typed: string; verdict: null | 'ok' | 'no' }

interface Scene {
  pos: Record<Who, number>;
  owner: (Who | null)[];
  die: number | null;
  rolling: boolean;
  popup: null | { title: string; body: string };
  quest: Quest | null;
  hearts: Record<Who, number>;
  fx: null | { who: Who; delta: number; key: number };
  hl: number | null;
  caption: string;
}

const START: Scene = {
  pos: { p: 6, c: 6 },
  owner: [null, null, null, null, null, null, null, null],
  die: null,
  rolling: false,
  popup: null,
  quest: null,
  hearts: { p: 3, c: 3 },
  fx: null,
  hl: null,
  caption: '',
};

const STEPS = [
  { title: 'Ziel und Würfeln', demo: true },
  { title: 'Freie Orte erkaufen', demo: true },
  { title: 'Miete zahlen', demo: true },
  { title: 'Sonderfelder', demo: true },
  { title: 'Schwierigkeit', demo: false },
  { title: 'Aufgaben tippen', demo: false },
  { title: 'Gegen den Computer', demo: false },
];

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function Tutorial({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // erhöht sich, um eine Szene neu zu starten
  const [scene, setScene] = useState<Scene>(START);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);

  // Szenen-Drehbuch je Schritt
  useEffect(() => {
    const set = (f: (s: Scene) => Scene) => {
      if (alive.current) setScene((s) => f(s));
    };
    const pause = async (ms: number) => {
      await wait(ms);
      return alive.current;
    };
    const hop = async (who: Who, path: number[]) => {
      for (const p of path) {
        set((s) => ({ ...s, pos: { ...s.pos, [who]: p } }));
        if (!(await pause(420))) return false;
      }
      return true;
    };
    const typeInto = async (text: string) => {
      for (let i = 1; i <= text.length; i++) {
        set((s) => ({ ...s, quest: s.quest && { ...s.quest, typed: text.slice(0, i) } }));
        if (!(await pause(340))) return false;
      }
      return true;
    };

    (async () => {
      set(() => ({ ...START }));
      if (!(await pause(500))) return;

      if (step === 0) {
        // Würfeln, passieren von Los
        set((s) => ({ ...s, pos: { p: 6, c: 6 }, caption: 'Deine Figur steht auf Frei Parken. Würfeln!' }));
        if (!(await pause(700))) return;
        set((s) => ({ ...s, rolling: true, caption: 'Der Würfel rollt …' }));
        if (!(await pause(900))) return;
        set((s) => ({ ...s, rolling: false, die: 3, caption: 'Der Würfel zeigt 3. Du ziehst 3 Felder.' }));
        if (!(await pause(600))) return;
        if (!(await hop('p', [7, 0, 1]))) return;
        set((s) => ({ ...s, fx: { who: 'p', delta: 1, key: Date.now() }, hearts: { ...s.hearts, p: s.hearts.p + 1 }, caption: 'Du hast Los überquert: +1 Leben ❤' }));
      }

      if (step === 1) {
        set((s) => ({ ...s, pos: { p: 0, c: 6 }, caption: 'Du stehst auf Los. Würfel: 1.' }));
        if (!(await pause(700))) return;
        set((s) => ({ ...s, rolling: true }));
        if (!(await pause(900))) return;
        set((s) => ({ ...s, rolling: false, die: 1 }));
        if (!(await pause(500))) return;
        if (!(await hop('p', [1]))) return;
        set((s) => ({ ...s, popup: { title: 'Zimmern erkaufen?', body: 'Löse eine Aufgabe in der vorgegebenen Zeit. Gelingt es, gehört dir der Ort.' } }));
        if (!(await pause(1800))) return;
        set((s) => ({ ...s, popup: null, quest: { text: '2 + 3 · 4 = ?', typed: '', verdict: null }, caption: 'Tippe die Antwort mit der Mathe-Tastatur.' }));
        if (!(await pause(500))) return;
        if (!(await typeInto('14'))) return;
        if (!(await pause(500))) return;
        set((s) => ({ ...s, quest: s.quest && { ...s.quest, verdict: 'ok' }, caption: 'Richtig! Punkt vor Strich: 2 + 12 = 14.' }));
        if (!(await pause(1400))) return;
        set((s) => ({ ...s, quest: null, owner: s.owner.map((o, i) => (i === 1 ? 'p' : o)), caption: 'Zimmern gehört dir. Die Farbe zeigt den Besitz.' }));
      }

      if (step === 2) {
        set((s) => ({ ...s, owner: [null, 'p', null, null, null, null, null, null], pos: { p: 6, c: 6 }, hearts: { p: 3, c: 3 }, caption: 'Der Computer steht auf Frei Parken. Würfel: 3.' }));
        if (!(await pause(800))) return;
        set((s) => ({ ...s, rolling: true }));
        if (!(await pause(900))) return;
        set((s) => ({ ...s, rolling: false, die: 3 }));
        if (!(await pause(500))) return;
        if (!(await hop('c', [7, 0, 1]))) return;
        set((s) => ({ ...s, popup: { title: 'Miete', body: 'Zimmern gehört dir. Der Computer muss eine Aufgabe lösen.' } }));
        if (!(await pause(1800))) return;
        set((s) => ({ ...s, popup: null, quest: { text: '5 · 7 = ?', typed: '', verdict: null }, caption: 'Der Computer tippt seine Antwort …' }));
        if (!(await pause(500))) return;
        if (!(await typeInto('36'))) return;
        if (!(await pause(500))) return;
        set((s) => ({ ...s, quest: s.quest && { ...s.quest, verdict: 'no' }, caption: 'Falsch! 5 · 7 ist 35. Das Leben geht an den Besitzer.' }));
        if (!(await pause(1000))) return;
        set((s) => ({
          ...s,
          quest: null,
          hearts: { p: s.hearts.p + 1, c: s.hearts.c - 1 },
          fx: { who: 'c', delta: -1, key: Date.now() },
          caption: 'Der Computer verliert 1 Leben, du bekommst 1 Leben dazu.',
        }));
      }

      if (step === 3) {
        set((s) => ({ ...s, pos: { p: 0, c: 6 }, caption: '' }));
        const erklaerung: [number, string][] = [
          [0, '🏁 Los: Beim Überqueren erhältst du 1 Leben.'],
          [2, '❓ Ereignis: Dort ziehst du eine Ereigniskarte mit Glück oder Pech.'],
          [6, '🅿️ Frei Parken: Hier passiert nichts.'],
        ];
        for (const [idx, text] of erklaerung) {
          set((s) => ({ ...s, hl: idx, caption: text }));
          if (!(await pause(2000))) return;
        }
        set((s) => ({ ...s, hl: null, pos: { p: 2, c: 6 }, caption: 'Deine Figur steht auf dem Ereignisfeld.' }));
        if (!(await pause(1400))) return;
        if (!(await hop('p', [3]))) return;
        set((s) => ({ ...s, hl: 3, caption: '👮 Ins Gefängnis: Du gehst direkt hin, ohne über Los zu ziehen.' }));
        if (!(await pause(1800))) return;
        set((s) => ({ ...s, hl: 5, pos: { p: 5, c: 6 }, caption: '🔒 Gefängnis: Du bist nur zu Besuch. Hier passiert nichts.' }));
        if (!(await pause(2000))) return;
        set((s) => ({ ...s, hl: null, caption: 'Auf dem echten Brett liegt das Gefängnis unten links, die Ecke gegenüber von Los.' }));
      }

      if (step >= 4) {
        set((s) => ({ ...s, caption: '' }));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, run]);

  const last = step === STEPS.length - 1;

  return (
    <Overlay label="Anleitung">
      <span className="eyebrow">Anleitung · Schritt {step + 1} von {STEPS.length}</span>
      <h2 className="title-sm">{STEPS[step].title}</h2>

      <div className="demo-stage">
        {step <= 3 && <MiniBoard scene={scene} />}
        {step === 4 && <ZoneVisual />}
        {step === 5 && <AnswerVisual />}
        {step === 6 && <ComputerVisual />}
      </div>

      {step <= 3 && <p className="demo-caption" aria-live="polite">{scene.caption || '\u00a0'}</p>}
      {step === 4 && <p className="demo-caption">Vorne sind die Aufgaben leicht, hinten werden sie schwerer. Je weiter du kommst, desto anspruchsvoller wird es.</p>}
      {step === 5 && <p className="demo-caption">Mit der Mathe-Tastatur tippst du Brüche wie 1/10, Klammern und Variablen ein. Wer eine Aufgabe beantwortet hat, bekommt sie in diesem Spiel nicht noch einmal.</p>}
      {step === 6 && <p className="demo-caption">Bei „Neues Spiel“ kannst du jeden Mitspieler als Mensch oder Computer einstellen. Der Computer würfelt, kauft Orte und löst Aufgaben.</p>}

      <div className="tut-dots" aria-hidden="true">
        {STEPS.map((_, k) => <span key={k} className={k === step ? 'dot-on' : ''} />)}
      </div>

      <div className="btn-row">
        <button className="btn btn-ghost" onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Zurück</button>
        {STEPS[step].demo && (
          <button className="btn btn-secondary" onClick={() => setRun(run + 1)}>▶ Demo ansehen</button>
        )}
        {last ? (
          <button className="btn btn-primary" onClick={onClose}>Los geht’s</button>
        ) : (
          <button className="btn btn-primary" onClick={() => setStep(step + 1)}>Weiter</button>
        )}
      </div>
      <button className="btn btn-ghost btn-small skip" onClick={onClose}>Überspringen</button>
    </Overlay>
  );
}

function MiniBoard({ scene }: { scene: Scene }) {
  return (
    <div className="mini-board" role="img" aria-label="Demo-Spielbrett" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}>
      {CELLS.map((c, i) => {
        const owner = scene.owner[i];
        return (
          <div
            key={c.name}
            className={`mini-cell mini-${c.kind} ${scene.hl === i ? 'mini-hl' : ''}`}
            style={{ gridRow: c.row + 1, gridColumn: c.col + 1 }}
          >
            {c.color && <span className="mini-stripe" style={{ background: c.color }} />}
            {c.icon && <span className="mini-icon">{c.icon}</span>}
            <span className="mini-name">{c.name}</span>
            {owner && <span className="mini-owner" style={{ background: owner === 'p' ? '#d81b60' : '#00897b' }} />}
          </div>
        );
      })}
      <div className="mini-center">
        {scene.die !== null && (
          <div className="mini-die">
            <Dice3D value={scene.die} rolling={scene.rolling} size={58} />
          </div>
        )}
        {scene.rolling && scene.die === null && <Dice3D value={1} rolling size={58} />}
      </div>

      <MiniFigure who="p" scene={scene} />
      <MiniFigure who="c" scene={scene} />

      {scene.fx && (
        <span key={scene.fx.key} className={`mini-fx ${scene.fx.delta > 0 ? 'fx-up' : 'fx-down'}`} style={{ left: scene.fx.who === 'p' ? '18%' : '82%' }}>
          {scene.fx.delta > 0 ? '+' : ''}{scene.fx.delta} ❤
        </span>
      )}

      {scene.popup && (
        <div className="mini-popup">
          <strong>{scene.popup.title}</strong>
          <small>{scene.popup.body}</small>
        </div>
      )}
      {scene.quest && (
        <div className="mini-quest">
          <div className="mini-q-text">{scene.quest.text}</div>
          <div className="mini-q-input">{scene.quest.typed || <span className="muted">…</span>}</div>
          {scene.quest.verdict && (
            <div className={`mini-verdict ${scene.quest.verdict === 'ok' ? 'ok' : 'no'}`}>
              {scene.quest.verdict === 'ok' ? '✓ Richtig' : '✗ Falsch'}
            </div>
          )}
        </div>
      )}

      <div className="mini-hearts" aria-label="Leben">
        <span style={{ color: '#d81b60' }}>Du {'❤'.repeat(Math.max(0, scene.hearts.p))}</span>
        <span style={{ color: '#00897b' }}>Computer {'❤'.repeat(Math.max(0, scene.hearts.c))}</span>
      </div>
    </div>
  );
}

function MiniFigure({ who, scene }: { who: Who; scene: Scene }) {
  const cell = CELLS[scene.pos[who]];
  const dx = who === 'p' ? -0.18 : 0.18;
  return (
    <div
      className="mini-token"
      style={{
        left: `${((cell.col + 0.5 + dx) / COLS) * 100}%`,
        top: `${((cell.row + 0.5 - 0.18) / ROWS) * 100}%`,
      }}
    >
      <Figure kind={who === 'p' ? 'hat' : 'car'} color={who === 'p' ? '#d81b60' : '#00897b'} size={38} />
    </div>
  );
}

function ZoneVisual() {
  return (
    <div className="zone-visual">
      <div className="zone z1"><b>Felder 1–7</b><span>⭐</span><small>leicht</small></div>
      <div className="zone z2"><b>Felder 8–14</b><span>⭐⭐</span><small>mittel</small></div>
      <div className="zone z3"><b>Felder 15–21</b><span>⭐⭐⭐</span><small>schwer</small></div>
    </div>
  );
}

function AnswerVisual() {
  return (
    <div className="answer-visual">
      <div className="av-q">Berechne: 1/2 + 1/10</div>
      <div className="av-box">6/10 + 1/10 = <strong>7/10</strong></div>
      <div className="mkb-demo">
        {['1', '/', '1', '0', '+', '−', '·', '(', ')', 'x'].map((k) => (
          <span key={k} className={`mkb-demo-key ${k === '/' ? 'mkb-demo-hot' : ''}`}>{k}</span>
        ))}
      </div>
    </div>
  );
}

function ComputerVisual() {
  return (
    <div className="pc-visual">
      <div className="pc-row"><span className="pc-name" style={{ background: '#d81b60' }}>Anna</span><span className="pc-btn pc-on">👤 Mensch</span></div>
      <div className="pc-row"><span className="pc-name" style={{ background: '#00897b' }}>Computer</span><span className="pc-btn pc-comp">🤖 Computer</span></div>
    </div>
  );
}

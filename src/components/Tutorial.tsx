import { useState } from 'react';
import { Overlay } from './Overlay';
import { Figure } from './Board';
import { Dice3D } from './Dice3D';

interface Step {
  title: string;
  text: string[];
  visual: React.ReactNode;
}

const STEPS: Step[] = [
  {
    title: 'Ziel des Spiels',
    text: [
      'Jeder Spieler startet mit 3 Leben auf dem Feld Los.',
      'Die Zeit läuft. Wenn sie abgelaufen ist, gewinnt, wer die meisten Leben hat.',
    ],
    visual: <span className="tut-big">❤ ❤ ❤</span>,
  },
  {
    title: 'Würfeln und ziehen',
    text: [
      'Würfle und ziehe deine Figur so viele Felder vor, wie der Würfel zeigt.',
      'Wenn deine Figur auf Los oder über Los zieht, erhältst du 1 Leben.',
    ],
    visual: <Dice3D value={4} rolling={false} size={64} />,
  },
  {
    title: 'Freie Orte erkaufen',
    text: [
      'Landest du auf einem freien Ort, kannst du ihn erkaufen.',
      'Dafür löst du eine Aufgabe in der vorgegebenen Zeit. Gelingt es nicht, verlierst du 1 Leben. Dann darf der nächste Spieler es versuchen.',
    ],
    visual: <span className="tut-big">🏠</span>,
  },
  {
    title: 'Miete zahlen',
    text: [
      'Landest du auf einem Ort, der einem anderen gehört, musst du Miete zahlen: eine Aufgabe lösen.',
      'Falsch oder zu spät heißt: 1 Leben geht an den Besitzer.',
    ],
    visual: <span className="tut-big">💸</span>,
  },
  {
    title: 'Farbgruppen',
    text: [
      'Besitzt jemand alle Orte einer Farbe, müssen Besucher dort zwei Aufgaben lösen.',
    ],
    visual: <span className="tut-big">🎨</span>,
  },
  {
    title: 'Felder und Symbole',
    text: [
      '🏁 Los: Überquerst du Los, erhältst du 1 Leben.',
      '🅿️ Frei Parken und 🔒 Gefängnis (nur zu Besuch) haben keine Wirkung.',
      '👮 Ins Gefängnis: Du wirst direkt ins Gefängnis gesetzt, ohne über Los zu ziehen.',
      '❓ Ereignis: Ein Glücks- oder Pechfeld, das du mit dem Ereignisfeld ziehst.',
    ],
    visual: <span className="tut-big">🏁 🅿️ 🔒 👮 ❓</span>,
  },
  {
    title: 'Aufgaben beantworten',
    text: [
      'Gib deine Antwort mit der Mathe-Tastatur ein, zum Beispiel 1/10 oder 0,6.',
      'Eine Aufgabe, die gestellt wurde, kommt in diesem Spiel nicht noch einmal.',
      'Einen Tipp gibt es bei manchen Aufgaben.',
    ],
    visual: <span className="tut-big">⅟₁₀</span>,
  },
  {
    title: 'Gegen den Computer',
    text: [
      'Bei „Neues Spiel“ kannst du einen Mitspieler durch den Computer ersetzen.',
      'Der Computer würfelt, zieht, kauft Orte und löst Aufgaben, mal mehr, mal weniger zuverlässig.',
    ],
    visual: <Figure kind="car" color="#00897b" size={72} />,
  },
];

export function Tutorial({ onClose }: { onClose: () => void }) {
  const [i, setI] = useState(0);
  const step = STEPS[i];
  const last = i === STEPS.length - 1;
  return (
    <Overlay label="Anleitung">
      <span className="eyebrow">Anleitung · {i + 1} von {STEPS.length}</span>
      <h2 className="title-sm">{step.title}</h2>
      <div className="tut-visual">{step.visual}</div>
      <ul className="tut-text">
        {step.text.map((t, k) => <li key={k}>{t}</li>)}
      </ul>
      <div className="tut-dots" aria-hidden="true">
        {STEPS.map((_, k) => <span key={k} className={k === i ? 'dot-on' : ''} />)}
      </div>
      <div className="btn-row">
        <button className="btn btn-ghost" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Zurück</button>
        {last ? (
          <button className="btn btn-primary" onClick={onClose}>Los geht’s</button>
        ) : (
          <button className="btn btn-primary" onClick={() => setI(i + 1)}>Weiter</button>
        )}
        <button className="btn btn-ghost" onClick={onClose}>Überspringen</button>
      </div>
    </Overlay>
  );
}

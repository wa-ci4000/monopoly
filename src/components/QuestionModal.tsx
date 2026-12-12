import { useEffect, useRef, useState } from 'react';
import { towns } from '../data/board';
import type { Aufgabe } from '../data/aufgaben';
import type { QCtx } from '../engine/game';
import { checkNumeric, checkTerm } from '../engine/expr';
import { MathLines } from './MathLines';
import { Timer } from './Timer';
import { Overlay } from './Overlay';

export type AnswerResult = 'correct' | 'wrong';

interface Props {
  q: QCtx;
  aufgabe: Aufgabe;
  questionMs: number;
  playerName: string;
  onResult: (r: AnswerResult) => void;
}

/**
 * Fragen-Dialog: Eine Aufgabe mit eindeutiger Antwort wird eingegeben und automatisch geprüft.
 * Zeitlimit läuft; bei Ablauf gilt die Aufgabe als falsch.
 */
export function QuestionModal({ q, aufgabe, questionMs, playerName, onResult }: Props) {
  const town = towns.find((t) => t.id === q.townId)!;
  const [input, setInput] = useState('');
  const [stage, setStage] = useState<'ask' | 'feedback'>('ask');
  const [verdict, setVerdict] = useState<AnswerResult | null>(null);
  const [remaining, setRemaining] = useState(questionMs);
  const [showHint, setShowHint] = useState(false);
  const startedAt = useRef(Date.now());
  const frozen = useRef(false);
  const finished = useRef(false);

  // Zeitlimit
  useEffect(() => {
    const iv = window.setInterval(() => {
      if (frozen.current) return;
      const left = questionMs - (Date.now() - startedAt.current);
      if (left <= 0) {
        window.clearInterval(iv);
        setRemaining(0);
        frozen.current = true;
        setVerdict('wrong');
        setStage('feedback');
      } else {
        setRemaining(left);
      }
    }, 100);
    return () => window.clearInterval(iv);
  }, [questionMs]);

  const submit = () => {
    if (stage !== 'ask' || !input.trim() || aufgabe.antwort === null) return;
    frozen.current = true;
    const ok = aufgabe.typ === 'term' ? checkTerm(input, aufgabe.antwort) : checkNumeric(input, aufgabe.antwort);
    setVerdict(ok ? 'correct' : 'wrong');
    setStage('feedback');
  };

  const finish = (r: AnswerResult) => {
    if (finished.current) return;
    finished.current = true;
    onResult(r);
  };

  const korrigiert = /korrigiert|nachgerechnet/.test(aufgabe.status);
  const urgent = remaining <= 10000;

  return (
    <Overlay label="Aufgabe">
      <div className="q-head">
        <div>
          <span className="eyebrow">{town.name} · {q.purpose === 'buy' ? 'Erkaufen' : 'Miete'}</span>
          <span className="eyebrow">
            {q.purpose === 'rent' && q.required > 1 ? `Frage ${q.answered + 1} von ${q.required} · ` : ''}
            {playerName} beantwortet
          </span>
          <span className="eyebrow">{aufgabe.thema}</span>
        </div>
        <Timer remaining={remaining} total={questionMs} />
      </div>

      {aufgabe.figur && <img className="q-figure" src={`./fig/${aufgabe.figur}`} alt="Abbildung zur Aufgabe" />}

      <div className={`q-body ${urgent ? 'urgent' : ''}`}>
        <MathLines lines={aufgabe.aufgabeTex} className="q-prompt" />
      </div>

      {stage === 'ask' && (
        <form
          className="answer-row"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            autoFocus
            inputMode={aufgabe.typ === 'term' ? 'text' : 'decimal'}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder={aufgabe.typ === 'term' ? 'Term, z. B. 3x+5' : 'Zahl, z. B. 3/5 oder 0,6'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Deine Antwort"
          />
          <button type="submit" className="btn btn-primary" disabled={!input.trim()}>
            Prüfen
          </button>
        </form>
      )}

      {stage === 'feedback' && (
        <div className="stack">
          <div className={`verdict verdict-${verdict}`}>
            {verdict === 'correct' ? '✓ Richtig!' : remaining <= 0 ? '⏱ Zeit abgelaufen' : '✗ Leider falsch'}
          </div>
          <div className="solution">
            <span className="eyebrow">Lösung</span>
            <MathLines lines={aufgabe.loesungTex} />
            {korrigiert && (
              <small className="muted">Hinweis: Die Lösung auf der Originalfolie war fehlerhaft. Hier steht die korrigierte Lösung.</small>
            )}
          </div>
          <button className="btn btn-primary" onClick={() => finish(verdict ?? 'wrong')}>Weiter</button>
        </div>
      )}

      {aufgabe.hinweis && stage === 'ask' && (
        <div className="hint-box">
          {!showHint ? (
            <button className="btn btn-ghost" onClick={() => setShowHint(true)}>Tipp anzeigen</button>
          ) : (
            aufgabe.hinweis.map((h, i) => <p key={i} className="hint-text">💡 {h}</p>)
          )}
        </div>
      )}
    </Overlay>
  );
}

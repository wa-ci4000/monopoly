import { useEffect, useRef, useState } from 'react';
import { questionFor, towns } from '../data/board';
import type { QCtx } from '../engine/game';
import { checkNumeric, checkTerm } from '../engine/expr';
import { MathLines } from './MathLines';
import { Timer } from './Timer';
import { Overlay } from './Overlay';

export type AnswerResult = 'correct' | 'wrong';

interface Props {
  q: QCtx;
  questionMs: number;
  playerName: string;
  onResult: (r: AnswerResult) => void;
}

/**
 * Fragen-Dialog. Rechen- und Termaufgaben werden automatisch geprüft,
 * Begründungen werden nach dem Anzeigen der Lösung selbst bewertet.
 */
export function QuestionModal({ q, questionMs, playerName, onResult }: Props) {
  const question = questionFor(q.townId, q.die!);
  const town = towns.find((t) => t.id === q.townId)!;
  const [input, setInput] = useState('');
  const [stage, setStage] = useState<'ask' | 'selbst' | 'feedback'>('ask');
  const [verdict, setVerdict] = useState<AnswerResult | null>(null);
  const [remaining, setRemaining] = useState(questionMs);
  const [showHint, setShowHint] = useState(false);
  const startedAt = useRef(Date.now());
  const frozen = useRef(false);
  const finished = useRef(false);

  const stop = () => {
    frozen.current = true;
  };

  // Zeitlimit: läuft, bis eine Antwort abgegeben oder die Lösung angezeigt wird
  useEffect(() => {
    const iv = window.setInterval(() => {
      if (frozen.current) return;
      const left = questionMs - (Date.now() - startedAt.current);
      if (left <= 0) {
        window.clearInterval(iv);
        setRemaining(0);
        stop();
        setVerdict('wrong');
        setStage('feedback');
      } else {
        setRemaining(left);
      }
    }, 100);
    return () => window.clearInterval(iv);
  }, [questionMs]);

  const submit = () => {
    if (stage !== 'ask' || !input.trim() || question.answer === null) return;
    stop();
    const ok =
      question.kind === 'calc'
        ? checkNumeric(input, question.answer)
        : checkTerm(input, question.answer);
    setVerdict(ok ? 'correct' : 'wrong');
    setStage('feedback');
  };

  const finish = (r: AnswerResult) => {
    if (finished.current) return;
    finished.current = true;
    onResult(r);
  };

  const proof = question.kind === 'proof';
  const timeTone = remaining <= 10000 ? 'urgent' : '';

  return (
    <Overlay label="Aufgabe">
      <div className="q-head">
        <div>
          <span className="eyebrow">{town.name} · {q.purpose === 'buy' ? 'Erkaufen' : 'Miete'}</span>
          <span className="eyebrow">
            {q.purpose === 'rent' && q.required > 1 ? `Frage ${q.answered + 1} von ${q.required} · ` : ''}
            {playerName} beantwortet
          </span>
        </div>
        <Timer remaining={remaining} total={questionMs} />
      </div>

      {question.figure && (
        <img className="q-figure" src={`./fig/${question.figure}`} alt="Abbildung zur Aufgabe" />
      )}

      <div className={`q-body ${timeTone}`}>
        <MathLines lines={question.promptLines} className="q-prompt" />
      </div>

      {stage === 'ask' && !proof && (
        <form
          className="answer-row"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            autoFocus
            inputMode="decimal"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            placeholder="Antwort, z. B. 3/5 oder 0,6"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Deine Antwort"
          />
          <button type="submit" className="btn btn-primary" disabled={!input.trim()}>
            Prüfen
          </button>
        </form>
      )}

      {stage === 'ask' && proof && (
        <div className="stack">
          <p className="hint-text">Begründung im Kopf oder auf Papier. Dann die Lösung zeigen und selbst prüfen.</p>
          <button
            className="btn btn-primary"
            onClick={() => {
              stop();
              setStage('selbst');
            }}
          >
            Fertig – Lösung zeigen
          </button>
        </div>
      )}

      {stage === 'selbst' && (
        <div className="stack">
          <div className="solution">
            <span className="eyebrow">Lösung</span>
            <MathLines lines={question.solution} />
          </div>
          <p className="hint-text">Ehrlich bleiben: Stimmt deine Begründung?</p>
          <div className="btn-row">
            <button className="btn btn-good" onClick={() => finish('correct')}>Richtig gelöst</button>
            <button className="btn btn-bad" onClick={() => finish('wrong')}>Nicht richtig</button>
          </div>
        </div>
      )}

      {stage === 'feedback' && (
        <div className="stack">
          <div className={`verdict verdict-${verdict}`}>
            {verdict === 'correct' ? '✓ Richtig!' : remaining <= 0 ? '⏱ Zeit abgelaufen' : '✗ Leider falsch'}
          </div>
          <div className="solution">
            <span className="eyebrow">Lösung</span>
            <MathLines lines={question.solution} />
            {question.corrected && (
              <small className="muted">Hinweis: Die Lösung auf der Originalfolie war fehlerhaft, hier ist die korrigierte Lösung.</small>
            )}
          </div>
          <button className="btn btn-primary" onClick={() => finish(verdict ?? 'wrong')}>
            Weiter
          </button>
        </div>
      )}

      {question.hint && stage !== 'feedback' && (
        <div className="hint-box">
          {!showHint ? (
            <button className="btn btn-ghost" onClick={() => setShowHint(true)}>Tipp anzeigen</button>
          ) : (
            question.hint.map((h, i) => <p key={i} className="hint-text">💡 {h}</p>)
          )}
        </div>
      )}
    </Overlay>
  );
}

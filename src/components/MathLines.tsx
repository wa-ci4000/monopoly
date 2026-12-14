import katex from 'katex';

/**
 * Zeigt Aufgaben- und Lösungszeilen an. Eine Zeile besteht aus Text (\text{...}) und Formeln.
 * Text bricht als Fließtext um, Formeln werden mit KaTeX gesetzt. So wird nichts als Formel
 * gesetzt, was Text ist, und lange Zeilen brechen zwischen Wörtern und Formeln um.
 */
export function MathLines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <div className={className ?? 'math-lines'}>
      {lines.map((l, i) => (
        <div key={i} className="math-line">
          {splitLine(l).map((part, k, all) => {
            // Kein Leerzeichen vor Satzzeichen: "6 ." wird zu "6."
            const next = all[k + 1];
            const space = next && !/^[.,;:!?…)]/.test(next.v) ? ' ' : '';
            return (
              <span key={k}>
                {part.t === 'text' ? (
                  <span className="seg-text">{part.v}</span>
                ) : (
                  <span className="seg-math" dangerouslySetInnerHTML={{ __html: renderTex(part.v) }} />
                )}
                {space}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export type Part = { t: 'text' | 'math'; v: string };

/** Zerlegt eine Zeile in Text- und Formelabschnitte. */
export function splitLine(line: string): Part[] {
  const out: Part[] = [];
  const re = /\\text\{((?:[^{}]|\{[^{}]*\})*)\}/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push({ t: 'math', v: line.slice(last, m.index).trim() });
    out.push({ t: 'text', v: unescapeTex(m[1]) });
    last = re.lastIndex;
  }
  if (last < line.length) out.push({ t: 'math', v: line.slice(last).trim() });
  return out.filter((p) => p.v.length > 0);
}

function unescapeTex(t: string): string {
  return t
    .replace(/\\textbackslash\{\}/g, '\\')
    .replace(/\\&/g, '&')
    .replace(/\\%/g, '%')
    .replace(/\\\$/g, '$')
    .replace(/\\#/g, '#')
    .replace(/\\_/g, '_')
    .replace(/\\\{/g, '{')
    .replace(/\\\}/g, '}');
}

export function renderTex(tex: string): string {
  try {
    return katex.renderToString(tex, { throwOnError: false, displayMode: false, output: 'html' });
  } catch {
    return tex;
  }
}

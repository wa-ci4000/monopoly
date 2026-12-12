import katex from 'katex';

/**
 * Zeigt LaTeX-Zeilen an. Reine Textzeilen (\text{...}) werden als Fließtext gesetzt,
 * damit sie umbrechen. Formelzeilen werden mit KaTeX gerendert und bei Bedarf horizontal scrollbar.
 */
export function MathLines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <div className={className ?? 'math-lines'}>
      {lines.map((l, i) => {
        const plain = plainTextOf(l);
        if (plain !== null) {
          return <p key={i} className="math-line text-line">{plain}</p>;
        }
        return (
          <div key={i} className="math-line formula-line" dangerouslySetInnerHTML={{ __html: renderTex(l) }} />
        );
      })}
    </div>
  );
}

/** Erkennt Zeilen, die nur aus einem \text{...}-Block bestehen, und gibt den Klartext zurück. */
export function plainTextOf(line: string): string | null {
  const m = line.trim().match(/^\\text\{([\s\S]*)\}$/);
  if (!m || m[1].includes('{') || m[1].includes('}')) return null;
  return m[1]
    .replace(/\\&/g, '&')
    .replace(/\\%/g, '%')
    .replace(/\\\$/g, '$')
    .replace(/\\#/g, '#')
    .replace(/\\_/g, '_')
    .replace(/\\textbackslash\{\}/g, '\\')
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

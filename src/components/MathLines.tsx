import katex from 'katex';

/** Zeigt LaTeX-Zeilen an (Formeln, Text innerhalb von \text{...}). */
export function MathLines({ lines, className }: { lines: string[]; className?: string }) {
  return (
    <div className={className ?? 'math-lines'}>
      {lines.map((l, i) => (
        <div key={i} className="math-line" dangerouslySetInnerHTML={{ __html: renderTex(l) }} />
      ))}
    </div>
  );
}

export function renderTex(tex: string): string {
  try {
    return katex.renderToString(tex, { throwOnError: false, displayMode: false, output: 'html' });
  } catch {
    return tex;
  }
}

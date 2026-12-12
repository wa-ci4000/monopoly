/**
 * Mini-Rechner für Schulmathematik: Zahlen, Brüche, Dezimalzahlen (auch mit Komma),
 * Klammern, implizite Multiplikation (5x, (x+1)(x-1)) und Variablen.
 * Wird genutzt, um Antworten der Spieler zu prüfen.
 */

type Node =
  | { k: 'num'; v: number }
  | { k: 'var'; name: string }
  | { k: 'neg'; a: Node }
  | { k: 'bin'; op: '+' | '-' | '*' | '/' | '^'; a: Node; b: Node };

type Tok =
  | { t: 'num'; v: number }
  | { t: 'id'; v: string }
  | { t: 'op'; v: string }
  | { t: 'lp' }
  | { t: 'rp' };

export class ExprError extends Error {}

/** Vereinheitlicht Schreibweisen: Unicode-Minus, Malzeichen, Doppelpunkt als Division, Komma als Dezimaltrennzeichen. */
export function normalize(input: string): string {
  let s = input
    .replace(/[\u2212\u2013\u2014]/g, '-')
    .replace(/[∙·×⋅]/g, '*')
    .replace(/[:÷]/g, '/')
    .replace(/\s+/g, '')
    .replace(/(\d),(\d)/g, '$1.$2');
  // Bei Gleichungen zählt die Seite nach dem letzten "=" (z.B. "5x+10x=15x")
  if (s.includes('=')) s = s.slice(s.lastIndexOf('=') + 1);
  return s;
}

function tokenize(s: string): Tok[] {
  const out: Tok[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const raw = s.slice(i, j);
      if (!/^(\d+\.?\d*|\.\d+)$/.test(raw)) throw new ExprError(`Ungültige Zahl "${raw}"`);
      out.push({ t: 'num', v: parseFloat(raw) });
      i = j;
    } else if (/[a-zA-Z]/.test(c)) {
      out.push({ t: 'id', v: c });
      i++;
    } else if ('+-*/^'.includes(c)) {
      out.push({ t: 'op', v: c });
      i++;
    } else if (c === '(') {
      out.push({ t: 'lp' });
      i++;
    } else if (c === ')') {
      out.push({ t: 'rp' });
      i++;
    } else {
      throw new ExprError(`Unerwartetes Zeichen "${c}"`);
    }
  }
  return out;
}

function parse(s: string): Node {
  const toks = tokenize(s);
  let p = 0;
  const peek = () => toks[p];
  const isOp = (v: string) => peek()?.t === 'op' && (peek() as { v: string }).v === v;
  const startsFactor = () => {
    const t = peek();
    return !!t && (t.t === 'num' || t.t === 'id' || t.t === 'lp');
  };

  function parseExpr(): Node {
    let node = parseTerm();
    while (isOp('+') || isOp('-')) {
      const op = (toks[p++] as { v: '+' | '-' }).v;
      node = { k: 'bin', op, a: node, b: parseTerm() };
    }
    return node;
  }
  function parseTerm(): Node {
    let node = parseUnary();
    for (;;) {
      if (isOp('*') || isOp('/')) {
        const op = (toks[p++] as { v: '*' | '/' }).v;
        node = { k: 'bin', op, a: node, b: parseUnary() };
      } else if (startsFactor()) {
        node = { k: 'bin', op: '*', a: node, b: parseUnary() };
      } else break;
    }
    return node;
  }
  function parseUnary(): Node {
    if (isOp('-')) { p++; return { k: 'neg', a: parseUnary() }; }
    if (isOp('+')) { p++; return parseUnary(); }
    return parsePower();
  }
  function parsePower(): Node {
    const base = parseFactor();
    if (isOp('^')) {
      p++;
      return { k: 'bin', op: '^', a: base, b: parseUnary() };
    }
    return base;
  }
  function parseFactor(): Node {
    const t = peek();
    if (!t) throw new ExprError('Unvollständiger Ausdruck');
    if (t.t === 'num') { p++; return { k: 'num', v: t.v }; }
    if (t.t === 'id') { p++; return { k: 'var', name: t.v }; }
    if (t.t === 'lp') {
      p++;
      const inner = parseExpr();
      if (!peek() || peek().t !== 'rp') throw new ExprError('Klammer fehlt');
      p++;
      return inner;
    }
    throw new ExprError('Ausdruck unvollständig');
  }

  const node = parseExpr();
  if (p !== toks.length) throw new ExprError('Ausdruck nicht vollständig auswertbar');
  return node;
}

function evalNode(n: Node, env: Record<string, number>): number {
  switch (n.k) {
    case 'num': return n.v;
    case 'var':
      if (!(n.name in env)) throw new ExprError(`Variable ${n.name} unbekannt`);
      return env[n.name];
    case 'neg': return -evalNode(n.a, env);
    case 'bin': {
      const a = evalNode(n.a, env);
      const b = evalNode(n.b, env);
      switch (n.op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/':
          if (b === 0) throw new ExprError('Division durch 0');
          return a / b;
        case '^': return Math.pow(a, b);
      }
    }
  }
}

function varsOf(n: Node, acc: Set<string> = new Set()): Set<string> {
  if (n.k === 'var') acc.add(n.name);
  else if (n.k === 'neg') varsOf(n.a, acc);
  else if (n.k === 'bin') { varsOf(n.a, acc); varsOf(n.b, acc); }
  return acc;
}

/** Wertet einen Ausdruck ohne Variablen aus. Gibt null zurück, wenn nicht auswertbar. */
export function evalNumber(input: string): number | null {
  try {
    const n = parse(normalize(input));
    if (varsOf(n).size > 0) return null;
    const v = evalNode(n, {});
    return Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

/** Prüft eine Zahlen-Antwort. Dezimalrundung auf ca. 3 Stellen wird akzeptiert. */
export function checkNumeric(input: string, answer: string): boolean {
  const a = evalNumber(answer);
  const v = evalNumber(input);
  if (a === null || v === null) return false;
  const tol = Math.max(1e-6, 1e-3 * Math.abs(a));
  return Math.abs(v - a) <= tol;
}

// Feste Testwerte, damit die Prüfung reproduzierbar ist.
const SAMPLE_VALUES = [2, -3, 5, 0.5, 7, -1.5, 4, 11];

/**
 * Prüft einen Term mit Variablen auf Gleichwertigkeit mit der Lösung.
 * Es wird an mehreren Stellen eingesetzt. Stimmt die Variable nicht (z.B. "a" statt "x"),
 * wird sie umbenannt, wenn beide Terme genau eine Variable haben.
 */
export function checkTerm(input: string, answer: string): boolean {
  let ai: Node, ui: Node;
  try {
    ai = parse(normalize(answer));
    ui = parse(normalize(input));
  } catch {
    return false;
  }
  const av = [...varsOf(ai)];
  let uv = [...varsOf(ui)];

  // Variable umbenennen, wenn genau eine Variable in beiden vorkommt
  if (av.length === 1 && uv.length === 1 && av[0] !== uv[0]) {
    ui = renameVar(ui, uv[0], av[0]);
    uv = [av[0]];
  }
  const allVars = [...new Set([...av, ...uv])];

  for (let t = 0; t < 6; t++) {
    const env: Record<string, number> = {};
    allVars.forEach((name, i) => {
      env[name] = SAMPLE_VALUES[(t + i * 3) % SAMPLE_VALUES.length];
    });
    try {
      const a = evalNode(ai, env);
      const u = evalNode(ui, env);
      const tol = Math.max(1e-9, 1e-9 * Math.abs(a));
      if (!Number.isFinite(a) || !Number.isFinite(u)) return false;
      if (Math.abs(a - u) > tol) return false;
    } catch {
      return false;
    }
  }
  return true;
}

function renameVar(n: Node, from: string, to: string): Node {
  switch (n.k) {
    case 'var': return n.name === from ? { k: 'var', name: to } : n;
    case 'neg': return { k: 'neg', a: renameVar(n.a, from, to) };
    case 'bin': return { k: 'bin', op: n.op, a: renameVar(n.a, from, to), b: renameVar(n.b, from, to) };
    default: return n;
  }
}

/** Ausdruck für die Anzeige formatieren (kleine Hilfe für Fehlermeldungen). */
export function isParsable(input: string): boolean {
  try { parse(normalize(input)); return true; } catch { return false; }
}

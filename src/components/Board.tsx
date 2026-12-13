import { ring, towns, cellOf, COLOR_HEX } from '../data/board';
import type { PlayerState } from '../engine/game';
import { PLAYER_COLORS, PLAYER_FIGURES, type FigureKind } from '../lib/store';

interface BoardProps {
  players: PlayerState[];
  owners: Record<string, number | null>;
  current: number;
  shownPos: number | null; // Zwischenposition während der Bewegung
  step: number; // Schrittzähler der laufenden Bewegung (für Sprung-Animation)
  highlightRing?: number | null;
}

/** Feld-Icons: Sonderfelder bekommen ein Symbol. */
const SPECIAL: Record<string, { icon: string; label: string; note?: string }> = {
  'corner-start': { icon: '🏁', label: 'Los', note: '+1 Leben beim Überqueren' },
  free: { icon: '🅿️', label: 'Frei Parken' },
  jail: { icon: '🔒', label: 'Gefängnis', note: 'Nur zu Besuch' },
  'goto-jail': { icon: '👮', label: 'Ins Gefängnis' },
  event: { icon: '❓', label: 'Ereignis' },
};

// Weiche Trennstellen (U+00AD): lange Ortsnamen brechen nur an erlaubten Silbengrenzen
const SHORT_NAMES: Record<string, string> = {
  Hussenhofen: 'Hus\u00ADsen\u00ADhofen',
  Herlikofen: 'Her\u00ADli\u00ADko\u00ADfen',
  Bettringen: 'Bet\u00ADtrin\u00ADgen',
  Spraitbach: 'Sprait\u00ADbach',
  Degenfeld: 'Degen\u00ADfeld',
  Mutlangen: 'Mut\u00ADlan\u00ADgen',
  Straßdorf: 'Straß\u00ADdorf',
  Waldstetten: 'Wald\u00ADstet\u00ADten',
  Großdeinbach: 'Groß\u00ADdein\u00ADbach',
  Durlangen: 'Dur\u00ADlan\u00ADgen',
  Alfdorf: 'Alf\u00ADdorf',
  Lindach: 'Lin\u00ADdach',
  'Schwäbisch Gmünd': 'Schwä\u00ADbisch Gmünd',
};

/** Spielbrett als 8x5-Raster mit Rand. Figuren gleiten zwischen den Feldern und springen beim Ziehen. */
export function Board({ players, owners, current, shownPos, step, highlightRing }: BoardProps) {
  // Figuren je Feld gruppieren, damit sie sich bei mehreren nicht überlagern
  const byCell = new Map<number, PlayerState[]>();
  players.forEach((p) => {
    const pos = p.id === current && shownPos !== null ? shownPos : p.pos;
    byCell.set(pos, [...(byCell.get(pos) ?? []), p]);
  });

  return (
    <div className="board" role="img" aria-label="Spielbrett">
      {ring.map((f, i) => {
        const { row, col } = cellOf(i);
        const town = f.type === 'town' ? towns.find((t) => t.id === f.id) : undefined;
        const ownerId = town ? owners[town.id] : null;
        const owner = ownerId !== null && ownerId !== undefined ? players[ownerId] : undefined;
        const special = SPECIAL[f.type];
        const name = town ? (SHORT_NAMES[town.name] ?? town.name) : "";
        const long = name.length > 9 && !name.includes(' ');
        const cls = [
          'cell',
          `cell-${f.type}`,
          highlightRing === i ? 'cell-hl' : '',
          long ? 'cell-long' : '',
          town?.name === 'Herlikofen' ? 'cell-long' : '',
        ].join(' ');
        return (
          <div key={f.id} className={cls} style={{ gridRow: row + 1, gridColumn: col + 1 }}>
            {town && <span className="cell-stripe" style={{ background: COLOR_HEX[town.color] }} />}
            {special ? (
              <>
                <span className="cell-icon" aria-hidden="true">{special.icon}</span>
                <span className="cell-name">{special.label}</span>
                {special.note && <span className="cell-note">{special.note}</span>}
              </>
            ) : (
              <span className="cell-name">{name}</span>
            )}
            {owner && (
              <span className="owner-dot" title={`Besitz: ${owner.name}`} style={{ background: PLAYER_COLORS[owner.id] }}>
                {owner.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
        );
      })}

      <div className="board-center">
        <div className="board-logo">Mathe-<br />Monopoly</div>
      </div>

      {[...byCell.entries()].flatMap(([pos, group]) => {
        const { row, col } = cellOf(pos);
        return group.map((p, k) => {
          // Eine Figur steht exakt in der Feldmitte, mehrere verteilen sich kreisförmig darum
          const n = group.length;
          const r = n === 1 ? 0 : 0.26;
          const angle = n === 1 ? 0 : (2 * Math.PI * k) / n - Math.PI / 2;
          const dx = r * Math.cos(angle);
          const dy = r * Math.sin(angle);
          const active = p.id === current;
          return (
            <div
              key={p.id}
              className={`token ${active ? 'token-active' : ''}`}
              style={{
                left: `${(col + 0.5 + dx) * 12.5}%`,
                top: `${(row + 0.5 + dy) * 20}%`,
              }}
              title={p.name}
            >
              <div key={active ? `s${step}` : 'idle'} className={`token-figure ${active && step > 0 ? 'hop' : ''}`}>
                <Figure kind={PLAYER_FIGURES[p.id] as FigureKind} color={PLAYER_COLORS[p.id]} />
              </div>
            </div>
          );
        });
      })}
    </div>
  );
}

/** Einfache Spielfiguren als SVG: Bauer, Auto, Zylinder, Stern. */
export function Figure({ kind, color, size = 100 }: { kind: FigureKind; color: string; size?: number }) {
  const stroke = '#fff';
  const common = { fill: color, stroke, strokeWidth: 4, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="figure-svg">
      {kind === 'pawn' && (
        <>
          <circle cx="50" cy="22" r="14" {...common} />
          <path d="M30 40 Q50 30 70 40 L76 78 Q50 86 24 78 Z" {...common} />
          <rect x="18" y="78" width="64" height="12" rx="6" {...common} />
        </>
      )}
      {kind === 'car' && (
        <>
          <path d="M14 58 L26 36 Q30 30 40 30 L62 30 Q72 30 76 36 L88 58 Q90 62 86 64 L86 74 L14 74 L14 64 Q10 62 14 58 Z" {...common} />
          <rect x="30" y="38" width="16" height="12" fill="#eaf6ff" stroke={stroke} strokeWidth={2} />
          <rect x="54" y="38" width="16" height="12" fill="#eaf6ff" stroke={stroke} strokeWidth={2} />
          <circle cx="28" cy="76" r="9" fill="#222" stroke={stroke} strokeWidth={3} />
          <circle cx="72" cy="76" r="9" fill="#222" stroke={stroke} strokeWidth={3} />
        </>
      )}
      {kind === 'hat' && (
        <>
          <ellipse cx="50" cy="78" rx="40" ry="10" {...common} />
          <rect x="26" y="26" width="48" height="50" rx="4" {...common} />
          <rect x="26" y="60" width="48" height="10" fill="#222" />
        </>
      )}
      {kind === 'star' && (
        <path d="M50 8 L61 36 L92 38 L68 58 L76 90 L50 73 L24 90 L32 58 L8 38 L39 36 Z" {...common} />
      )}
    </svg>
  );
}

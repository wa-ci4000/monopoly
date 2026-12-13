import { ring, towns, cellOf, COLOR_HEX } from '../data/board';
import type { PlayerState } from '../engine/game';
import { PLAYER_COLORS, PLAYER_FIGURES, type FigureKind } from '../lib/store';
import { Dice3D } from './Dice3D';

interface BoardProps {
  players: PlayerState[];
  owners: Record<string, number | null>;
  current: number;
  shownPos: number | null; // Zwischenposition während der Bewegung
  step: number; // Schrittzähler der laufenden Bewegung (für Sprung-Animation)
  highlightRing?: number | null;
  centerDie?: { value: number; rolling: boolean; caption: string } | null;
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
export function Board({ players, owners, current, shownPos, step, highlightRing, centerDie }: BoardProps) {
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
        {centerDie ? (
          <div className="center-die">
            <Dice3D value={centerDie.value} rolling={centerDie.rolling} size={86} />
            <span className="center-die-caption">{centerDie.caption}</span>
          </div>
        ) : (
          <div className="board-logo">Mathe-<br />Monopoly</div>
        )}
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

/** Spielfiguren wie im klassischen Monopoly: Hut, Auto, Hund, Schiff (SVG, Farbe je Spieler). */
export function Figure({ kind, color, size = 100 }: { kind: FigureKind; color: string; size?: number }) {
  const edge = '#2b2118';
  const body = { fill: color, stroke: edge, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
  const shine = { fill: '#ffffff', opacity: 0.35 };
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true" className="figure-svg">
      {kind === 'hat' && (
        <>
          {/* Zylinder */}
          <rect x="30" y="14" width="40" height="46" rx="3" {...body} />
          <rect x="30" y="50" width="40" height="8" fill="#1b1b1b" />
          <rect x="30" y="50" width="40" height="8" fill="none" stroke={color} strokeWidth="2" />
          <ellipse cx="50" cy="62" rx="38" ry="9" {...body} />
          <rect x="36" y="18" width="5" height="26" rx="2.5" {...shine} />
        </>
      )}
      {kind === 'car' && (
        <>
          {/* Auto (Seitenansicht) */}
          <path d="M10 60 Q10 50 20 48 L34 30 Q38 26 46 26 L66 26 Q72 26 76 32 L86 48 Q92 50 92 58 L92 70 Q92 74 88 74 L12 74 Q10 74 10 70 Z" {...body} />
          <path d="M37 33 L30 46 L50 46 L50 33 Z" fill="#e8f6ff" stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M54 33 L54 46 L76 46 L69 33 Z" fill="#e8f6ff" stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="14" y="58" width="10" height="4" rx="2" fill="#ffe27a" />
          <circle cx="28" cy="76" r="10" fill="#2b2118" stroke={edge} strokeWidth="3" />
          <circle cx="28" cy="76" r="3.5" fill="#cfd8dc" />
          <circle cx="72" cy="76" r="10" fill="#2b2118" stroke={edge} strokeWidth="3" />
          <circle cx="72" cy="76" r="3.5" fill="#cfd8dc" />
        </>
      )}
      {kind === 'dog' && (
        <>
          {/* Hund (sitzend, Seitenansicht) */}
          <path d="M26 58 Q8 56 10 40 Q12 34 18 40 Q18 50 30 52 Z" {...body} />
          <path d="M34 88 L34 74 Q34 56 50 54 L58 54 Q74 58 74 74 L74 88 Z" {...body} />
          <ellipse cx="56" cy="36" rx="16" ry="18" {...body} />
          <ellipse cx="72" cy="42" rx="11" ry="8" {...body} />
          <path d="M46 26 Q34 26 36 48 Q44 46 50 38 Z" fill="#2b2118" stroke={edge} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="82" cy="40" r="3.2" fill="#2b2118" />
          <circle cx="60" cy="32" r="3" fill="#2b2118" />
          <path d="M60 30 Q66 26 70 30" fill="none" stroke="#2b2118" strokeWidth="2" strokeLinecap="round" />
          <rect x="36" y="82" width="10" height="8" rx="3" fill="#2b2118" />
          <rect x="60" y="82" width="10" height="8" rx="3" fill="#2b2118" />
          <path d="M45 42 Q50 46 56 44" fill="none" stroke={edge} strokeWidth="1.5" opacity="0.4" />
        </>
      )}
      {kind === 'ship' && (
        <>
          {/* Schiff */}
          <path d="M12 62 L88 62 L76 84 L24 84 Z" {...body} />
          <rect x="48" y="16" width="5" height="48" fill={edge} />
          <path d="M55 20 L80 56 L55 56 Z" {...body} />
          <path d="M44 26 L22 56 L44 56 Z" {...body} />
          <path d="M58 14 L70 18 L58 22 Z" fill="#e53935" stroke={edge} strokeWidth="2" strokeLinejoin="round" />
          <rect x="30" y="66" width="8" height="6" rx="1.5" fill="#ffffff" opacity="0.8" />
          <rect x="46" y="66" width="8" height="6" rx="1.5" fill="#ffffff" opacity="0.8" />
          <rect x="62" y="66" width="8" height="6" rx="1.5" fill="#ffffff" opacity="0.8" />
        </>
      )}
    </svg>
  );
}

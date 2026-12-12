import { ring, towns, cellOf, COLOR_HEX } from '../data/board';
import type { PlayerState } from '../engine/game';
import { PLAYER_COLORS } from '../lib/store';

interface BoardProps {
  players: PlayerState[];
  owners: Record<string, number | null>;
  current: number;
  shownPos: number | null; // Zwischenposition während der Bewegung
  highlightRing?: number | null;
}

/** Spielbrett als 8x5-Raster mit Rand. Spielfiguren sind absolut positioniert und gleiten zwischen den Feldern. */
export function Board({ players, owners, current, shownPos, highlightRing }: BoardProps) {
  return (
    <div className="board" role="img" aria-label="Spielbrett">
      {ring.map((f, i) => {
        const { row, col } = cellOf(i);
        const town = f.type === 'town' ? towns.find((t) => t.id === f.id) : undefined;
        const ownerId = town ? owners[town.id] : null;
        const owner = ownerId !== null && ownerId !== undefined ? players[ownerId] : undefined;
        const cls = ['cell', `cell-${f.type}`, highlightRing === i ? 'cell-hl' : ''].join(' ');
        return (
          <div
            key={f.id}
            className={cls}
            style={{ gridRow: row + 1, gridColumn: col + 1 }}
          >
            {town && <span className="cell-stripe" style={{ background: COLOR_HEX[town.color] }} />}
            <span className="cell-name">{cornerLabel(f.type, f.name)}</span>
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
      {players.map((p) => {
        const pos = p.id === current && shownPos !== null ? shownPos : p.pos;
        const { row, col } = cellOf(pos);
        const offX = (p.id % 2) * 0.42 + 0.29;
        const offY = Math.floor(p.id / 2) * 0.42 + 0.29;
        return (
          <div
            key={p.id}
            className={`token ${p.id === current ? 'token-active' : ''}`}
            style={{
              left: `${(col + offX) * 12.5}%`,
              top: `${(row + offY) * 20}%`,
              background: PLAYER_COLORS[p.id],
            }}
            title={p.name}
          >
            {p.name.charAt(0).toUpperCase()}
          </div>
        );
      })}
    </div>
  );
}

function cornerLabel(type: string, name: string): string {
  switch (type) {
    case 'corner-start': return 'LOS';
    case 'free': return 'Frei Parken';
    case 'jail': return 'Gefängnis';
    case 'goto-jail': return 'Ins Gefäng-nis';
    case 'event': return '?';
    default: return name;
  }
}

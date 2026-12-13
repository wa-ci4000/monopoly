import { towns, COLOR_HEX, COLOR_LABEL } from '../data/board';
import type { GameState } from '../engine/game';
import { groupProgress } from '../engine/game';
import { PLAYER_COLORS, PLAYER_FIGURES } from '../lib/store';
import { Figure } from './Board';

/** Spielerkarte mit Leben und Karteninventar (eigene Straßen, Gruppenfortschritt). */
export function PlayerPanel({ state, playerId, active }: { state: GameState; playerId: number; active: boolean }) {
  const p = state.players[playerId];
  const progress = groupProgress(state, playerId);
  const cards = p.cards.map((id) => towns.find((t) => t.id === id)!).filter(Boolean);
  const completeGroups = Object.entries(progress).filter(([, g]) => g.total > 0 && g.owned === g.total);

  return (
    <section className={`player-panel ${active ? 'player-active' : ''}`} style={{ borderColor: PLAYER_COLORS[playerId] }}>
      <header className="player-head">
        <span className="player-avatar" style={{ background: PLAYER_COLORS[playerId] }}>
          <Figure kind={PLAYER_FIGURES[playerId]} color="#ffffff00" size={34} />
        </span>
        <div className="player-meta">
          <strong>{p.name}</strong>
          <Hearts key={p.lives} count={p.lives} />
        </div>
        <div className="player-stats" title="Richtige / falsche Antworten">
          <span className="ok">✓ {p.correct}</span>
          <span className="bad">✗ {p.wrong}</span>
        </div>
      </header>

      <div className="group-chips">
        {Object.entries(progress).map(([color, g]) => (
          <span key={color} className={`chip ${g.owned === g.total && g.total > 0 ? 'chip-full' : ''}`}>
            <i style={{ background: COLOR_HEX[color] }} /> {COLOR_LABEL[color]} {g.owned}/{g.total}
          </span>
        ))}
      </div>
      {completeGroups.length > 0 && (
        <p className="group-note">Vollständige Farbgruppe: Besucher müssen zwei Fragen lösen.</p>
      )}

      <div className="inventory" aria-label={`Karten von ${p.name}`}>
        {cards.length === 0 && <p className="muted">Noch keine Karten.</p>}
        {cards.map((t, i) => (
          <article key={t.id} className={`card ${i === cards.length - 1 ? 'card-new' : ''}`}>
            <div className="card-stripe" style={{ background: COLOR_HEX[t.color] }} />
            <strong>{t.name}</strong>
            <small>
              {t.info.slice(0, 2).map(([k, v]) => (
                <span key={k}>
                  {k} {v}
                  <br />
                </span>
              ))}
            </small>
          </article>
        ))}
      </div>
    </section>
  );
}

function Hearts({ count }: { count: number }) {
  return (
    <span className="hearts" aria-label={`${count} Leben`}>
      {Array.from({ length: Math.max(count, 0) }).map((_, i) => (
        <span key={i} className="heart">♥</span>
      ))}
      {count === 0 && <span className="muted">keine Leben</span>}
    </span>
  );
}

import { useMemo, useState } from 'react';
import { buildMatches, table, outcome, type League, type Match } from '../engine/league';
import { PLAYER_COLORS, type GameSetup } from '../lib/store';
import { themen as alleThemen } from '../data/aufgaben';
import { ThemenAuswahl } from '../components/ThemenAuswahl';

interface Props {
  league: League | null;
  onChange: (l: League | null) => void;
  onPlay: (match: Match, league: League) => void;
  onBack: () => void;
}

const GAME_MINUTES = [10, 15, 20, 25];
const QUESTION_SECONDS = [30, 45, 60, 90];

export function setupForMatch(league: League, match: Match): GameSetup {
  const home = league.players.find((p) => p.id === match.home)!;
  const away = league.players.find((p) => p.id === match.away)!;
  return {
    players: [
      { name: home.name, color: PLAYER_COLORS[0], leagueId: home.id },
      { name: away.name, color: PLAYER_COLORS[1], leagueId: away.id },
    ],
    durationMs: league.gameMinutes * 60_000,
    questionMs: league.questionSeconds * 1000,
    matchId: match.id,
    themen: league.themen,
  };
}

export function LeagueScreen({ league, onChange, onPlay, onBack }: Props) {
  if (!league) return <LeagueCreate onCreate={onChange} onBack={onBack} />;
  return <LeagueView league={league} onChange={onChange} onPlay={onPlay} onBack={onBack} />;
}

function LeagueCreate({ onCreate, onBack }: { onCreate: (l: League) => void; onBack: () => void }) {
  const [name, setName] = useState('Mathe-Liga');
  const [players, setPlayers] = useState('Anna\nBen\nClara\nDaniel');
  const [double, setDouble] = useState(false);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(60);
  const [themenSel, setThemenSel] = useState<string[]>(alleThemen.map((t) => t.thema));

  const names = players.split('\n').map((n) => n.trim()).filter(Boolean);
  const unique = new Set(names.map((n) => n.toLowerCase())).size === names.length;
  const valid = names.length >= 2 && unique && themenSel.length > 0;

  const create = () => {
    const ps = names.map((n, i) => ({ id: `p${i + 1}`, name: n }));
    const ids = ps.map((p) => p.id);
    onCreate({
      id: `liga-${Date.now()}`,
      name: name.trim() || 'Liga',
      players: ps,
      matches: buildMatches(ids, double),
      doubleRound: double,
      gameMinutes: minutes,
      questionSeconds: seconds,
      createdAt: new Date().toISOString(),
      themen: themenSel,
    });
  };

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>Neue Liga</h2>
      </header>
      <section className="panel">
        <label className="field-row"><span>Name</span><input value={name} onChange={(e) => setName(e.target.value)} maxLength={30} /></label>
        <label className="stack">
          <span>Spieler (einer pro Zeile, mindestens 2)</span>
          <textarea rows={6} value={players} onChange={(e) => setPlayers(e.target.value)} />
        </label>
        {!unique && <p className="bad small">Namen müssen eindeutig sein.</p>}
        <label className="check">
          <input type="checkbox" checked={double} onChange={(e) => setDouble(e.target.checked)} />
          Hin- und Rückrunde (jeder spielt zweimal gegen jeden)
        </label>
      </section>
      <ThemenAuswahl value={themenSel} onChange={setThemenSel} />
      <section className="panel">
        <label className="field-row">
          <span>Spielzeit je Spiel</span>
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {GAME_MINUTES.map((m) => <option key={m} value={m}>{m} Minuten</option>)}
          </select>
        </label>
        <label className="field-row">
          <span>Zeit pro Aufgabe</span>
          <select value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}>
            {QUESTION_SECONDS.map((s) => <option key={s} value={s}>{s} Sekunden</option>)}
          </select>
        </label>
      </section>
      <button className="btn btn-primary btn-big" disabled={!valid} onClick={create}>
        Liga erstellen ({names.length} Spieler, {double ? 2 : 1}× jeder gegen jeden)
      </button>
    </div>
  );
}

function LeagueView({ league, onChange, onPlay, onBack }: Props & { league: League }) {
  const [tab, setTab] = useState<'table' | 'plan' | 'admin'>('table');
  const rows = useMemo(() => table(league), [league]);
  const played = league.matches.filter((m) => m.result).length;
  const nameOf = (id: string) => league.players.find((p) => p.id === id)?.name ?? '?';

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>{league.name}</h2>
      </header>
      <p className="muted small">{played} von {league.matches.length} Spielen gespielt</p>

      <nav className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === 'table'} className={tab === 'table' ? 'tab on' : 'tab'} onClick={() => setTab('table')}>Tabelle</button>
        <button role="tab" aria-selected={tab === 'plan'} className={tab === 'plan' ? 'tab on' : 'tab'} onClick={() => setTab('plan')}>Spielplan</button>
        <button role="tab" aria-selected={tab === 'admin'} className={tab === 'admin' ? 'tab on' : 'tab'} onClick={() => setTab('admin')}>Verwaltung</button>
      </nav>

      {tab === 'table' && (
        <section className="panel table-wrap">
          <table className="league-table">
            <thead>
              <tr>
                <th>#</th><th>Spieler</th><th>Sp</th><th>S</th><th>U</th><th>N</th><th>Leben</th><th>Diff</th><th>Pkt</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.playerId} className={i === 0 && r.played > 0 ? 'leader' : ''}>
                  <td>{i + 1}</td>
                  <td className="name">{r.name}</td>
                  <td>{r.played}</td>
                  <td>{r.won}</td>
                  <td>{r.drawn}</td>
                  <td>{r.lost}</td>
                  <td>{r.livesFor}:{r.livesAgainst}</td>
                  <td>{r.diff > 0 ? `+${r.diff}` : r.diff}</td>
                  <td className="pts">{r.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted small">Sieg 3 · Unentschieden 1 · Niederlage 0. Leben = Lebenspunkte am Spielende (Tore-Analogie).</p>
        </section>
      )}

      {tab === 'plan' && (
        <section className="plan">
          {groupByRound(league.matches).map(([round, ms]) => (
            <div key={round} className="panel">
              <h3>Runde {round}</h3>
              {ms.map((m) => {
                const h = nameOf(m.home);
                const a = nameOf(m.away);
                const res = m.result;
                const o = res ? outcome(res.lives, m.home, m.away) : null;
                return (
                  <div key={m.id} className="match">
                    <span className={o === 'home' ? 'win' : o === 'away' ? 'lose' : ''}>{h}</span>
                    <span className="score">
                      {res ? `${res.lives[m.home] ?? 0} : ${res.lives[m.away] ?? 0}` : 'vs'}
                    </span>
                    <span className={o === 'away' ? 'win' : o === 'home' ? 'lose' : ''}>{a}</span>
                    {res ? (
                      <small className="muted">{o === 'draw' ? 'Unentschieden' : `${o === 'home' ? h : a} gewinnt`}</small>
                    ) : (
                      <button className="btn btn-primary btn-small" onClick={() => onPlay(m, league)}>Spielen</button>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </section>
      )}

      {tab === 'admin' && (
        <section className="panel">
          <h3>Teilnehmer</h3>
          <ul className="plain">
            {league.players.map((p) => <li key={p.id}>{p.name}</li>)}
          </ul>
          <p className="muted small">Erstellt am {new Date(league.createdAt).toLocaleDateString('de-DE')} · {league.doubleRound ? 'Hin- und Rückrunde' : 'Einfache Runde'} · {league.gameMinutes} Min. je Spiel · {league.questionSeconds} s je Aufgabe</p>
          <button
            className="btn btn-bad"
            onClick={() => {
              if (window.confirm('Liga wirklich löschen? Alle Ergebnisse gehen verloren.')) onChange(null);
            }}
          >
            Liga löschen
          </button>
        </section>
      )}
    </div>
  );
}

function groupByRound(matches: Match[]): [number, Match[]][] {
  const map = new Map<number, Match[]>();
  for (const m of matches) {
    if (!map.has(m.round)) map.set(m.round, []);
    map.get(m.round)!.push(m);
  }
  return [...map.entries()].sort((a, b) => a[0] - b[0]);
}

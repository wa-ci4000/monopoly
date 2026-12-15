import { useEffect, useState } from 'react';
import { api, getSession, onlineConfigured, pvp, type PvpView, type Session } from '../lib/api';

interface Props {
  onBack: () => void;
  onOpen: (id: string, status: PvpView['status']) => void;
}

/** PvP-Spiel: Anmeldung, Einladungen, eigene Spiele und neues Spiel anlegen. */
export function PvpScreen({ onBack, onOpen }: Props) {
  const [session, setSession] = useState<Session | null>(getSession());
  if (!onlineConfigured) {
    return (
      <div className="screen">
        <Head onBack={onBack} title="PvP-Spiel" />
        <section className="panel"><p>Für PvP-Spiele ist der Liga-Server nicht eingerichtet.</p></section>
      </div>
    );
  }
  if (!session) return <Login onDone={setSession} onBack={onBack} />;
  return <Matches session={session} onBack={onBack} onOpen={onOpen} />;
}

function Head({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <header className="screen-head">
      <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
      <h2>{title}</h2>
    </header>
  );
}

function Login({ onDone, onBack }: { onDone: (s: Session) => void; onBack: () => void }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="screen">
      <Head onBack={onBack} title="PvP-Spiel" />
      <section className="panel">
        <p>Melde dich mit deinem Namen und Passwort an.</p>
        <label className="stack"><span>Name</span><input value={name} maxLength={16} onChange={(e) => setName(e.target.value)} /></label>
        <label className="stack"><span>Passwort</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="bad">{error}</p>}
        <button
          className="btn btn-primary btn-big"
          disabled={!name.trim() || !password}
          onClick={async () => {
            try {
              onDone(await api.login(name.trim(), password));
            } catch (e) {
              setError((e as Error).message);
            }
          }}
        >
          Anmelden
        </button>
      </section>
    </div>
  );
}

function Matches({ session, onBack, onOpen }: { session: Session; onBack: () => void; onOpen: Props['onOpen'] }) {
  const [matches, setMatches] = useState<PvpView[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [players, setPlayers] = useState(2);
  const [minutes, setMinutes] = useState(15);
  const [seconds, setSeconds] = useState(60);
  const me = session.user.id;

  const load = async () => {
    try {
      setMatches((await pvp.list()).matches);
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  };
  useEffect(() => {
    void load();
    const iv = window.setInterval(() => void load(), 2000);
    return () => window.clearInterval(iv);
  }, []);

  const invites = (matches ?? []).filter((m) => m.status === 'lobby' && m.invites.some((i) => i.userId === me && i.status === 'pending'));
  const mine = (matches ?? []).filter((m) => m.seats.some((s) => s.userId === me) && !invites.includes(m));

  return (
    <div className="screen">
      <Head onBack={onBack} title="PvP-Spiel" />
      <p className="muted small">Angemeldet als <strong>{session.user.name}</strong></p>
      {error && <p className="bad">{error}</p>}

      {invites.length > 0 && (
        <section className="panel invite-panel">
          <h3>📨 Einladungen</h3>
          {invites.map((m) => (
            <div key={m.id} className="invite-row">
              <span>Spiel von <strong>{m.seats[0]?.name}</strong> · {m.maxPlayers} Spieler</span>
              <div className="btn-row">
                <button className="btn btn-good btn-small" onClick={async () => { await pvp.respond(m.id, true); onOpen(m.id, 'lobby'); }}>Annehmen</button>
                <button className="btn btn-ghost btn-small" onClick={async () => { await pvp.respond(m.id, false); void load(); }}>Ablehnen</button>
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="panel">
        <h3>Meine Spiele</h3>
        {matches === null && <p className="muted">Lade …</p>}
        {matches?.length === 0 || (matches && mine.length === 0) ? <p className="muted">Noch keine Spiele.</p> : null}
        {mine.map((m) => (
          <button key={m.id} className="game-row" onClick={() => onOpen(m.id, m.status)}>
            <span>
              {m.status === 'lobby' ? '⏳ Lobby' : m.status === 'running' ? '▶ Läuft' : '🏁 Beendet'} · {m.seats.map((s) => s.name).join(', ')}
            </span>
            <span className="muted small">{m.status === 'over' && m.result ? m.result.reason : `${m.seats.length}/${m.maxPlayers} Spieler`}</span>
          </button>
        ))}
      </section>

      <section className="panel">
        <h3>Neues Spiel</h3>
        <div className="segmented" role="radiogroup" aria-label="Anzahl Spieler">
          {[2, 3, 4].map((n) => (
            <button key={n} className={n === players ? 'seg seg-on' : 'seg'} onClick={() => setPlayers(n)}>{n} Spieler</button>
          ))}
        </div>
        <label className="field-row"><span>Spielzeit</span>
          <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
            {[10, 15, 20, 25].map((m) => <option key={m} value={m}>{m} Minuten</option>)}
          </select>
        </label>
        <label className="field-row"><span>Zeit für eine Aufgabe</span>
          <select value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}>
            {[30, 45, 60].map((s) => <option key={s} value={s}>{s} Sekunden</option>)}
          </select>
        </label>
        <button
          className="btn btn-primary btn-big"
          onClick={async () => {
            try {
              const r = await pvp.create({ maxPlayers: players, minutes, questionSec: seconds });
              onOpen(r.match.id, 'lobby');
            } catch (e) {
              setError((e as Error).message);
            }
          }}
        >
          Spiel anlegen und Mitspieler einladen
        </button>
        <p className="muted small">Du wartest in der Lobby, bis deine Mitspieler zusagen. Dann startest du das Spiel.</p>
      </section>
    </div>
  );
}

/** Lobby: Mitspieler suchen und einladen, Spiel starten. */
export function PvpLobby({ id, session, onBack, onStarted }: { id: string; session: Session; onBack: () => void; onStarted: () => void }) {
  const [m, setM] = useState<PvpView | null>(null);
  const [q, setQ] = useState('');
  const [found, setFound] = useState<{ id: string; name: string }[]>([]);
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const r = await pvp.get(id);
        setM(r.match);
        if (r.match.status === 'running') onStarted();
        if (r.match.status === 'over') setError(r.match.result?.reason ?? 'Das Spiel ist beendet.');
      } catch (e) {
        setError((e as Error).message);
      }
    };
    void load();
    const iv = window.setInterval(() => void load(), 1000);
    return () => window.clearInterval(iv);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (q.trim().length < 1) return setFound([]);
    const t = window.setTimeout(async () => {
      try {
        setFound((await pvp.users(q.trim())).users);
      } catch {
        setFound([]);
      }
    }, 250);
    return () => window.clearTimeout(t);
  }, [q]);

  if (!m) {
    return (
      <div className="screen"><Head onBack={onBack} title="Lobby" />{error ? <p className="bad">{error}</p> : <p className="muted">Lade …</p>}</div>
    );
  }
  const isHost = m.hostId === session.user.id;
  const open = m.maxPlayers - m.seats.length - m.invites.filter((i) => i.status === 'pending').length;

  return (
    <div className="screen">
      <Head onBack={onBack} title="Lobby" />
      {error && <p className="bad">{error}</p>}
      <section className="panel">
        <h3>Mitspieler ({m.seats.length}/{m.maxPlayers})</h3>
        <ul className="plain">
          {m.seats.map((s) => <li key={s.userId}>👤 {s.name} {s.userId === m.hostId && <small className="muted">(Gastgeber)</small>}</li>)}
          {m.invites.filter((i) => !m.seats.some((s) => s.userId === i.userId)).map((i) => (
            <li key={i.userId} className="muted">
              ✉️ {i.name} – {i.status === 'pending' ? 'wartet auf Antwort' : i.status === 'declined' ? 'hat abgelehnt' : 'hat zugesagt'}
            </li>
          ))}
        </ul>
        {!isHost && <p className="muted small">Der Gastgeber startet das Spiel, sobald genug Mitspieler da sind.</p>}
      </section>

      {isHost && (
        <section className="panel">
          <h3>Mitspieler einladen</h3>
          <input placeholder="Name suchen …" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Name suchen" />
          {found.filter((u) => !m.seats.some((s) => s.userId === u.id) && !m.invites.some((i) => i.userId === u.id)).map((u) => (
            <label key={u.id} className="check">
              <input
                type="checkbox"
                checked={picked.includes(u.id)}
                disabled={!picked.includes(u.id) && picked.length >= open}
                onChange={(e) => setPicked(e.target.checked ? [...picked, u.id] : picked.filter((x) => x !== u.id))}
              />
              {u.name}
            </label>
          ))}
          <button
            className="btn btn-secondary"
            disabled={picked.length === 0}
            onClick={async () => {
              try {
                setM((await pvp.invite(id, picked)).match);
                setPicked([]);
                setQ('');
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            Einladung senden ({picked.length})
          </button>
          <button
            className="btn btn-primary btn-big"
            disabled={m.seats.length < 2}
            onClick={async () => {
              try {
                await pvp.start(id);
                onStarted();
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            Spiel starten
          </button>
        </section>
      )}

      <button className="btn btn-ghost" onClick={async () => { await pvp.leave(id); onBack(); }}>Lobby verlassen</button>
    </div>
  );
}

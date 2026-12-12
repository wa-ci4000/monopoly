import { useEffect, useMemo, useState } from 'react';
import { api, getSession, onlineConfigured, type OnlineLeague, type Session } from '../lib/api';
import { table, outcome, type Match } from '../engine/league';
import { themen as alleThemen } from '../data/aufgaben';
import { ThemenAuswahl } from '../components/ThemenAuswahl';

interface Props {
  focusLeagueId?: string | null;
  onPlay: (league: OnlineLeague, match: Match) => void;
  onBack: () => void;
}

export function OnlineScreen({ focusLeagueId, onPlay, onBack }: Props) {
  if (!onlineConfigured) {
    return (
      <div className="screen">
        <Head onBack={onBack} title="Online-Liga" />
        <section className="panel">
          <p>Online-Ligen sind in dieser Version nicht eingerichtet. Der Liga-Server braucht eine Adresse beim Bauen der App (Variable VITE_API_URL).</p>
        </section>
      </div>
    );
  }
  const [session, setSession] = useState<Session | null>(getSession());
  if (!session) return <AuthForm onDone={setSession} onBack={onBack} />;
  return <Dashboard session={session} onLogout={() => { void api.logout().finally(() => setSession(null)); }} focusLeagueId={focusLeagueId} onPlay={onPlay} onBack={onBack} />;
}

function Head({ onBack, title }: { onBack: () => void; title: string }) {
  return (
    <header className="screen-head">
      <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
      <h2>{title}</h2>
    </header>
  );
}

function AuthForm({ onDone, onBack }: { onDone: (s: Session) => void; onBack: () => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      const s = mode === 'login' ? await api.login(name, password) : await api.register(name, password);
      onDone(s);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="screen">
      <Head onBack={onBack} title="Online-Liga" />
      <section className="panel">
        <div className="segmented">
          <button className={mode === 'login' ? 'seg seg-on' : 'seg'} onClick={() => setMode('login')}>Anmelden</button>
          <button className={mode === 'register' ? 'seg seg-on' : 'seg'} onClick={() => setMode('register')}>Neu registrieren</button>
        </div>
        <label className="stack"><span>Name</span><input value={name} maxLength={16} onChange={(e) => setName(e.target.value)} /></label>
        <label className="stack"><span>Passwort (mind. 6 Zeichen)</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p className="bad">{error}</p>}
        <button className="btn btn-primary btn-big" disabled={busy || !name.trim() || !password} onClick={submit}>
          {mode === 'login' ? 'Anmelden' : 'Registrieren'}
        </button>
        <p className="muted small">Ligen sind geschlossen: Du siehst nur Ligen, in die du eingeladen wurdest.</p>
      </section>
    </div>
  );
}

function Dashboard({ session, onLogout, focusLeagueId, onPlay, onBack }: { session: Session; onLogout: () => void; focusLeagueId?: string | null; onPlay: Props['onPlay']; onBack: () => void }) {
  const [leagues, setLeagues] = useState<OnlineLeague[] | null>(null);
  const [openId, setOpenId] = useState<string | null>(focusLeagueId ?? null);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const reload = async () => {
    try {
      setLeagues(await api.listLeagues());
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  };
  useEffect(() => { void reload(); }, []);

  if (openId) {
    return <LeagueDetail id={openId} session={session} onBack={() => { setOpenId(null); void reload(); }} onPlay={onPlay} />;
  }

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>Online-Ligen</h2>
      </header>
      <p className="muted small">Angemeldet als <strong>{session.user.name}</strong> · <button className="linklike" onClick={onLogout}>Abmelden</button></p>
      {error && <p className="bad">{error}</p>}

      <section className="panel">
        <h3>Meine Ligen</h3>
        {leagues === null && <p className="muted">Lade …</p>}
        {leagues?.length === 0 && <p className="muted">Noch keine Liga. Erstelle eine oder tritt mit einem Code bei.</p>}
        <ul className="plain">
          {leagues?.map((l) => (
            <li key={l.id}>
              <button className="linklike" onClick={() => setOpenId(l.id)}>{l.name}</button>{' '}
              <small className="muted">{l.status === 'anmeldung' ? 'Anmeldung offen' : 'läuft'} · {l.players.length} Mitglieder</small>
            </li>
          ))}
        </ul>
      </section>

      <JoinBox onJoined={(l) => setOpenId(l.id)} onError={setError} />

      {creating ? (
        <CreateLeague onCreated={(l) => setOpenId(l.id)} onCancel={() => setCreating(false)} onError={setError} />
      ) : (
        <button className="btn btn-primary btn-big" onClick={() => setCreating(true)}>Neue Liga erstellen</button>
      )}
    </div>
  );
}

function JoinBox({ onJoined, onError }: { onJoined: (l: OnlineLeague) => void; onError: (m: string) => void }) {
  const [code, setCode] = useState('');
  return (
    <section className="panel">
      <h3>Mit Einladungscode beitreten</h3>
      <div className="answer-row">
        <input value={code} maxLength={6} placeholder="Code, z. B. K7AB2X" onChange={(e) => setCode(e.target.value.toUpperCase())} aria-label="Einladungscode" />
        <button
          className="btn btn-primary"
          disabled={code.trim().length !== 6}
          onClick={async () => {
            try {
              onJoined(await api.join(code.trim()));
            } catch (e) {
              onError((e as Error).message);
            }
          }}
        >
          Beitreten
        </button>
      </div>
    </section>
  );
}

function CreateLeague({ onCreated, onCancel, onError }: { onCreated: (l: OnlineLeague) => void; onCancel: () => void; onError: (m: string) => void }) {
  const [name, setName] = useState('Klasse 7 – Mathe-Liga');
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(60);
  const [double, setDouble] = useState(false);
  const [themenSel, setThemenSel] = useState<string[]>(alleThemen.map((t) => t.thema));
  return (
    <section className="panel">
      <h3>Neue Liga</h3>
      <label className="stack"><span>Name</span><input value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></label>
      <label className="field-row"><span>Spielzeit je Spiel</span>
        <select value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
          {[10, 15, 20, 25].map((m) => <option key={m} value={m}>{m} Minuten</option>)}
        </select>
      </label>
      <label className="field-row"><span>Zeit pro Aufgabe</span>
        <select value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}>
          {[30, 45, 60, 90].map((s) => <option key={s} value={s}>{s} Sekunden</option>)}
        </select>
      </label>
      <label className="check"><input type="checkbox" checked={double} onChange={(e) => setDouble(e.target.checked)} /> Hin- und Rückrunde</label>
      <ThemenAuswahl value={themenSel} onChange={setThemenSel} />
      <div className="btn-row">
        <button
          className="btn btn-primary"
          disabled={themenSel.length === 0 || !name.trim()}
          onClick={async () => {
            try {
              onCreated(await api.createLeague({ name: name.trim(), gameMinutes: minutes, questionSeconds: seconds, doubleRound: double, themen: themenSel }));
            } catch (e) {
              onError((e as Error).message);
            }
          }}
        >
          Liga erstellen
        </button>
        <button className="btn btn-ghost" onClick={onCancel}>Abbrechen</button>
      </div>
      <p className="muted small">Danach bekommst du einen Einladungscode. Teile ihn nur mit den Spielern, die mitspielen sollen.</p>
    </section>
  );
}

function LeagueDetail({ id, session, onBack, onPlay }: { id: string; session: Session; onBack: () => void; onPlay: Props['onPlay'] }) {
  const [league, setLeague] = useState<OnlineLeague | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      setLeague(await api.getLeague(id));
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  };
  useEffect(() => { void load(); }, [id]);

  const rows = useMemo(() => (league ? table(league) : []), [league]);
  if (!league) {
    return (
      <div className="screen">
        <header className="screen-head"><button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button><h2>Liga</h2></header>
        {error ? <p className="bad">{error}</p> : <p className="muted">Lade …</p>}
      </div>
    );
  }

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    try {
      await fn();
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };
  const nameOf = (pid: string) => league.players.find((p) => p.id === pid)?.name ?? '?';

  return (
    <div className="screen">
      <header className="screen-head">
        <button className="btn btn-ghost btn-small" onClick={onBack}>← Zurück</button>
        <h2>{league.name}</h2>
      </header>
      {error && <p className="bad">{error}</p>}

      {league.status === 'anmeldung' && (
        <section className="panel">
          <h3>Anmeldung</h3>
          {league.isOwner ? (
            <>
              <p>Einladungscode: <strong className="code">{league.code}</strong></p>
              <p className="muted small">Teilnehmer treten mit diesem Code bei. Danach startest du die Liga.</p>
            </>
          ) : (
            <p className="muted small">Der Besitzer lädt die Mitspieler ein und startet die Liga.</p>
          )}
          <h3>Mitglieder ({league.players.length})</h3>
          <ul className="plain">
            {league.players.map((p) => (
              <li key={p.id}>
                {p.name} {p.id === league.ownerId && <small className="muted">(Besitzer)</small>}
                {league.isOwner && p.id !== league.ownerId && (
                  <button className="linklike small" disabled={busy} onClick={() => run(() => api.removeMember(league.id, p.id))}> entfernen</button>
                )}
              </li>
            ))}
          </ul>
          <div className="btn-row">
            {league.isOwner && (
              <button className="btn btn-primary" disabled={busy || league.players.length < 2} onClick={() => run(() => api.start(league.id))}>
                Liga starten ({league.players.length} Spieler)
              </button>
            )}
            {!league.isOwner && (
              <button className="btn btn-ghost" disabled={busy} onClick={() => run(async () => { await api.leave(league.id); onBack(); })}>Liga verlassen</button>
            )}
          </div>
        </section>
      )}

      <section className="panel table-wrap">
        <h3>Tabelle</h3>
        <table className="league-table">
          <thead><tr><th>#</th><th>Spieler</th><th>Sp</th><th>S</th><th>U</th><th>N</th><th>Leben</th><th>Diff</th><th>Pkt</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.playerId} className={r.playerId === session.user.id ? 'leader' : ''}>
                <td>{i + 1}</td><td className="name">{r.name}</td><td>{r.played}</td><td>{r.won}</td><td>{r.drawn}</td><td>{r.lost}</td>
                <td>{r.livesFor}:{r.livesAgainst}</td><td>{r.diff > 0 ? `+${r.diff}` : r.diff}</td><td className="pts">{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {league.status === 'laufend' && (
        <section className="panel">
          <h3>Spielplan</h3>
          {league.matches.map((m) => {
            const o = m.result ? outcome(m.result.lives, m.home, m.away) : null;
            const mine = m.home === session.user.id || m.away === session.user.id;
            return (
              <div key={m.id} className="match">
                <span className={o === 'home' ? 'win' : o === 'away' ? 'lose' : ''}>{nameOf(m.home)}</span>
                <span className="score">{m.result ? `${m.result.lives[m.home]} : ${m.result.lives[m.away]}` : 'vs'}</span>
                <span className={o === 'away' ? 'win' : o === 'home' ? 'lose' : ''}>{nameOf(m.away)}</span>
                {m.result ? (
                  <small className="muted">Eingetragen von {nameOf(m.result.reportedBy ?? '')}</small>
                ) : (
                  <button className="btn btn-primary btn-small" onClick={() => onPlay(league, m)} title={mine ? '' : 'Du bist nicht beteiligt, du kannst das Spiel trotzdem austragen.'}>Spielen</button>
                )}
              </div>
            );
          })}
          <p className="muted small">Gespielt wird auf einem Gerät. Nach dem Spiel wird das Ergebnis automatisch in die Liga eingetragen.</p>
        </section>
      )}
    </div>
  );
}

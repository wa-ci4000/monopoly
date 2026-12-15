import { useState } from 'react';
import { api } from '../lib/api';
import { onlineConfigured } from '../lib/api';
import { createProfile, normalizeName, validateName, type Profile } from '../lib/profile';

/**
 * Erster Start: Der Spielername wird festgelegt. Er ist danach fest und dient als eindeutige ID.
 * Mit Liga-Server wird der Name dort reserviert; Doppelungen werden abgelehnt.
 */
export function ProfileSetup({ onDone }: { onDone: (p: Profile) => void }) {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const fehler = validateName(name);
    if (fehler) return setError(fehler);
    if (onlineConfigured && password.length < 6) return setError('Das Passwort braucht mindestens 6 Zeichen. Du brauchst es, um dich auf einem anderen Gerät anzumelden.');
    setBusy(true);
    setError(null);
    try {
      if (onlineConfigured) {
        // Name auf dem Server reservieren; schlägt fehl, wenn er schon vergeben ist
        await api.register(normalizeName(name), password);
      }
      onDone(createProfile(name));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="screen profile-screen">
      <div className="profile-hero">
        <div className="profile-hat">🎩</div>
        <h1>Willkommen!</h1>
        <p>Wie heißt du? Dein Name bleibt für immer gleich und zeigt dich in den Ligen an.</p>
      </div>
      <section className="panel">
        <label className="stack">
          <span>Dein Name</span>
          <input
            value={name}
            maxLength={16}
            autoFocus
            autoComplete="off"
            placeholder="z. B. Lena"
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        {onlineConfigured && (
          <label className="stack profile-pw">
            <span>Passwort (mind. 6 Zeichen)</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        )}
        <p className="muted small">Der Name kann später nicht mehr geändert werden. Jeden Namen gibt es nur einmal.</p>
        {error && <p className="bad">{error}</p>}
        <button className="btn btn-primary btn-big" disabled={busy || !name.trim()} onClick={submit}>
          {busy ? 'Einen Moment …' : 'Los geht’s!'}
        </button>
      </section>
    </div>
  );
}

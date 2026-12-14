import { useState } from 'react';
import { Home } from './screens/Home';
import { NewGame } from './screens/NewGame';
import { LeagueScreen, setupForMatch } from './screens/League';
import { Game } from './screens/Game';
import { load, save, remove, KEY_LEAGUE, KEY_ACTIVE, PLAYER_COLORS, type ActiveGame, type GameSetup } from './lib/store';
import { OnlineScreen } from './screens/Online';
import { api, type OnlineLeague } from './lib/api';
import { getProfile, type Profile } from './lib/profile';
import { ProfileSetup } from './screens/ProfileSetup';
import type { League, Match } from './engine/league';
import type { GameState } from './engine/game';

type Screen =
  | { k: 'home' }
  | { k: 'new' }
  | { k: 'league' }
  | { k: 'online'; focus?: string | null }
  | { k: 'game'; setup: GameSetup; resume?: GameState };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ k: 'home' });
  const [league, setLeagueState] = useState<League | null>(() => load<League | null>(KEY_LEAGUE, null));
  const [active, setActive] = useState<ActiveGame | null>(() => load<ActiveGame | null>(KEY_ACTIVE, null));
  const [profile, setProfile] = useState<Profile | null>(() => getProfile());

  // Erster Start: Name festlegen, bevor etwas anderes angezeigt wird
  if (!profile) return <ProfileSetup onDone={setProfile} />;

  const setLeague = (l: League | null) => {
    setLeagueState(l);
    if (l) save(KEY_LEAGUE, l);
    else remove(KEY_LEAGUE);
  };

  const startGame = (setup: GameSetup) => {
    remove(KEY_ACTIVE);
    setActive(null);
    setScreen({ k: 'game', setup });
  };

  const playMatch = (match: Match, l: League) => {
    setScreen({ k: 'game', setup: setupForMatch(l, match) });
  };

  const finishGame = (setup: GameSetup, state: GameState) => {
    remove(KEY_ACTIVE);
    setActive(null);
    if (setup.online) {
      const lives: Record<string, number> = {};
      const correct: Record<string, number> = {};
      const wrong: Record<string, number> = {};
      setup.players.forEach((p, i) => {
        if (!p.leagueId) return;
        lives[p.leagueId] = state.players[i].lives;
        correct[p.leagueId] = state.players[i].correct;
        wrong[p.leagueId] = state.players[i].wrong;
      });
      const match = { id: setup.online.matchId, round: 0, home: setup.players[0].leagueId!, away: setup.players[1].leagueId!, result: null };
      api.submitResult(setup.online.leagueId, match, { lives, correct, wrong }).catch((e: Error) => {
        window.alert(`Ergebnis konnte nicht eingetragen werden: ${e.message}`);
      });
      return;
    }
    if (!setup.matchId) return;
    // Ergebnis in die Liga übernehmen (Leben, richtige/falsche Antworten je Spieler)
    setLeagueState((prev) => {
      if (!prev) return prev;
      const lives: Record<string, number> = {};
      const correct: Record<string, number> = {};
      const wrong: Record<string, number> = {};
      setup.players.forEach((p, i) => {
        if (!p.leagueId) return;
        lives[p.leagueId] = state.players[i].lives;
        correct[p.leagueId] = state.players[i].correct;
        wrong[p.leagueId] = state.players[i].wrong;
      });
      const next: League = {
        ...prev,
        matches: prev.matches.map((m) =>
          m.id === setup.matchId ? { ...m, result: { lives, correct, wrong, playedAt: new Date().toISOString() } } : m,
        ),
      };
      save(KEY_LEAGUE, next);
      return next;
    });
  };

  const exitGame = () => {
    const setup = screen.k === 'game' ? screen.setup : null;
    setActive(load<ActiveGame | null>(KEY_ACTIVE, null));
    if (setup?.online) setScreen({ k: 'online', focus: setup.online.leagueId });
    else setScreen(setup?.matchId ? { k: 'league' } : { k: 'home' });
  };

  const playOnline = (l: OnlineLeague, m: Match) => {
    const home = l.players.find((p) => p.id === m.home);
    const away = l.players.find((p) => p.id === m.away);
    if (!home || !away) return;
    setScreen({
      k: 'game',
      setup: {
        players: [
          { name: home.name, color: PLAYER_COLORS[0], leagueId: home.id },
          { name: away.name, color: PLAYER_COLORS[1], leagueId: away.id },
        ],
        durationMs: l.gameMinutes * 60_000,
        questionMs: l.questionSeconds * 1000,
        matchId: m.id,
        themen: l.themen,
        online: { leagueId: l.id, matchId: m.id },
      },
    });
  };

  switch (screen.k) {
    case 'home':
      return (
        <Home
          onNew={() => setScreen({ k: 'new' })}
          onLeague={() => setScreen({ k: 'league' })}
          onOnline={() => setScreen({ k: 'online' })}
          leagueName={league?.name}
          onResume={
            active && Array.isArray(active.state.used)
              ? () => setScreen({ k: 'game', setup: active.setup, resume: active.state })
              : undefined
          }
        />
      );
    case 'new':
      return <NewGame onStart={startGame} onBack={() => setScreen({ k: 'home' })} />;
    case 'online':
      return (
        <OnlineScreen
          focusLeagueId={screen.focus}
          onPlay={playOnline}
          onBack={() => setScreen({ k: 'home' })}
        />
      );
    case 'league':
      return (
        <LeagueScreen
          league={league}
          onChange={setLeague}
          onPlay={playMatch}
          onBack={() => setScreen({ k: 'home' })}
        />
      );
    case 'game':
      return (
        <Game
          key={screen.setup.matchId ?? 'friendly'}
          setup={screen.setup}
          resume={screen.resume}
          onFinish={(state) => finishGame(screen.setup, state)}
          onExit={exitGame}
        />
      );
  }
}

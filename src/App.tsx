import { useState } from 'react';
import { Home } from './screens/Home';
import { NewGame } from './screens/NewGame';
import { LeagueScreen, setupForMatch } from './screens/League';
import { Game } from './screens/Game';
import { load, save, remove, KEY_LEAGUE, KEY_ACTIVE, type ActiveGame, type GameSetup } from './lib/store';
import type { League, Match } from './engine/league';
import type { GameState } from './engine/game';

type Screen =
  | { k: 'home' }
  | { k: 'new' }
  | { k: 'league' }
  | { k: 'game'; setup: GameSetup; resume?: GameState };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ k: 'home' });
  const [league, setLeagueState] = useState<League | null>(() => load<League | null>(KEY_LEAGUE, null));
  const [active, setActive] = useState<ActiveGame | null>(() => load<ActiveGame | null>(KEY_ACTIVE, null));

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
    const wasMatch = screen.k === 'game' && !!screen.setup.matchId;
    setActive(load<ActiveGame | null>(KEY_ACTIVE, null));
    setScreen(wasMatch ? { k: 'league' } : { k: 'home' });
  };

  switch (screen.k) {
    case 'home':
      return (
        <Home
          onNew={() => setScreen({ k: 'new' })}
          onLeague={() => setScreen({ k: 'league' })}
          leagueName={league?.name}
          onResume={
            active
              ? () => setScreen({ k: 'game', setup: active.setup, resume: active.state })
              : undefined
          }
        />
      );
    case 'new':
      return <NewGame onStart={startGame} onBack={() => setScreen({ k: 'home' })} />;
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

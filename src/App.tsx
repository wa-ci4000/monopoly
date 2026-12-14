import { useState } from 'react';
import { Home } from './screens/Home';
import { NewGame } from './screens/NewGame';
import { PvpScreen } from './screens/Pvp';
import { OnlineScreen } from './screens/Online';
import { Game } from './screens/Game';
import { load, remove, KEY_ACTIVE, type ActiveGame, type GameSetup } from './lib/store';
import { getProfile, type Profile } from './lib/profile';
import { ProfileSetup } from './screens/ProfileSetup';
import type { GameState } from './engine/game';

type Screen =
  | { k: 'home' }
  | { k: 'cpu' }
  | { k: 'pvp' }
  | { k: 'online' }
  | { k: 'game'; setup: GameSetup; resume?: GameState };

export default function App() {
  const [screen, setScreen] = useState<Screen>({ k: 'home' });
  const [active, setActive] = useState<ActiveGame | null>(() => load<ActiveGame | null>(KEY_ACTIVE, null));
  const [profile, setProfile] = useState<Profile | null>(() => getProfile());

  // Erster Start: Name festlegen, bevor etwas anderes angezeigt wird
  if (!profile) return <ProfileSetup onDone={setProfile} />;

  const startGame = (setup: GameSetup) => {
    remove(KEY_ACTIVE);
    setActive(null);
    setScreen({ k: 'game', setup });
  };

  const finishGame = () => {
    remove(KEY_ACTIVE);
    setActive(null);
  };

  const exitGame = () => {
    setActive(load<ActiveGame | null>(KEY_ACTIVE, null));
    setScreen({ k: 'home' });
  };

  switch (screen.k) {
    case 'home':
      return (
        <Home
          onCpu={() => setScreen({ k: 'cpu' })}
          onPvp={() => setScreen({ k: 'pvp' })}
          onOnline={() => setScreen({ k: 'online' })}
          onResume={
            active && Array.isArray(active.state.used)
              ? () => setScreen({ k: 'game', setup: active.setup, resume: active.state })
              : undefined
          }
        />
      );
    case 'cpu':
      return <NewGame onStart={startGame} onBack={() => setScreen({ k: 'home' })} />;
    case 'pvp':
      return <PvpScreen onBack={() => setScreen({ k: 'home' })} />;
    case 'online':
      return <OnlineScreen onBack={() => setScreen({ k: 'home' })} />;
    case 'game':
      return (
        <Game
          key={screen.resume ? 'resume' : 'new'}
          setup={screen.setup}
          resume={screen.resume}
          onFinish={finishGame}
          onExit={exitGame}
        />
      );
  }
}

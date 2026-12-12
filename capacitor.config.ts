import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'de.mathemonopoly.app',
  appName: 'Mathe-Monopoly',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
  },
};

export default config;

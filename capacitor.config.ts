import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.findit.wordgame', // Change to a unique permanent ID before first Play Store release.
  appName: 'Findit',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;


import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.exito-chatbot',
  appName: 'exito-chatbot',
  webDir: 'dist',
  server: {
    url: 'https://exito-chatbot.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  android: {
    path: 'android',
    buildOptions: {
      keystorePath: null,
      keystorePassword: null,
      keystoreAlias: null,
      keystoreAliasPassword: null,
      releaseType: null,
    }
  }
};

export default config;

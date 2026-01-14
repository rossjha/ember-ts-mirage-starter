import ApplicationInstance from '@ember/application/instance';
import { makeServer } from '../mirage/server';
import config from '../config/environment';

export function initialize(owner: ApplicationInstance) {
  const env = config.environment;

  // Only run in development or test
  if (env === 'development' || env === 'test') {
    // Shutdown existing server if it exists (fixes hot reload issues)
    // @ts-ignore
    if (window.server) {
      // @ts-ignore
      window.server.shutdown();
    }

    // @ts-ignore
    window.server = makeServer({ environment: env });
    console.log('[Mirage] Server started via Initializer');
  }
}

// FIX: Explicitly define the object before exporting
const MirageInitializer = {
  name: 'mirage',
  initialize,
};

export default MirageInitializer;

// This file configures the initialization of Sentry on the client.
// The config you add here will be used whenever a users loads a page in their browser.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import { APP_ENV, __DEV__ } from "@infra/config";
import * as Sentry from "@sentry/nextjs";
import packageJson from "./package.json";

if (!__DEV__) {
  Sentry.init({
    dsn: "https://f8b2a0a5cd1db3bf76680a045f18a6e1@o1153615.ingest.sentry.io/4506296746573824",
    release: packageJson.version,

    // Adjust this value in production, or use tracesSampler for greater control
    tracesSampleRate: 1,

    // Setting this option to true will print useful information to the console while you're setting up Sentry.
    debug: APP_ENV === "staging",

    replaysOnErrorSampleRate: 1.0,

    // This sets the sample rate to be 10%. You may want this to be 100% while
    // in development and sample at a lower rate in production
    replaysSessionSampleRate: 0.1,
    environment: APP_ENV,
    autoSessionTracking: false,

    // You can remove this option if you're not planning to use the Sentry Session Replay feature:
    integrations:
      APP_ENV === "production"
        ? [
            new Sentry.Replay({
              // Additional Replay configuration goes in here, for example:
              maskAllText: true,
              blockAllMedia: true,
            }),
          ]
        : undefined,
  });
}

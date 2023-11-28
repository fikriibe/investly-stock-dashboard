// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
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
    autoSessionTracking: false,

    // Setting this option to true will print useful information to the console while you're setting up Sentry.
    debug: APP_ENV === "staging",
    environment: APP_ENV,
  });
}

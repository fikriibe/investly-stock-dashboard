// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import { APP_ENV, __DEV__ } from "@infra/config";
import * as Sentry from "@sentry/nextjs";

if (!__DEV__) {
  Sentry.init({
    dsn: "https://a670207fb585882d54d8178b47b4027a@o1153615.ingest.sentry.io/4506296053792768",

    // Adjust this value in production, or use tracesSampler for greater control
    tracesSampleRate: 1,

    // Setting this option to true will print useful information to the console while you're setting up Sentry.
    debug: APP_ENV === "staging",
    environment: APP_ENV,
  });
}

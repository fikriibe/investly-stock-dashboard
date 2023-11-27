// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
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

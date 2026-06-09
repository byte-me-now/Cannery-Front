const dsn = import.meta.env.VITE_SENTRY_DSN;

if (dsn && import.meta.env.PROD) {
  import("@sentry/react").then(({ init }) => {
    init({ dsn, environment: import.meta.env.MODE });
  });
}

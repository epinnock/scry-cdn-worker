export const CONFIG = {
  RATE_LIMIT: {
    MAX_REQUESTS: 100,
    WINDOW_MS: 60000, // 1 minute
  },
  CACHE: {
    DEFAULT_TTL: 1800, // 30 minutes
  },
  R2: {
    SIGNED_URL_TTL: 3600, // 1 hour
  }
};
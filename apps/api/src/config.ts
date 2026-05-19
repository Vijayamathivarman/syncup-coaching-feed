function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const config = {
  port: Number(process.env.PORT ?? 3001),
  mongodbUri: required("MONGODB_URI", "mongodb://localhost:27017/syncup"),
  redisUrl: required("REDIS_URL", "redis://localhost:6379"),
  corsOrigin: required("CORS_ORIGIN", "http://localhost:3000"),
  feedCacheKey: process.env.FEED_CACHE_KEY ?? "feed:all",
  feedCacheTtlSeconds: Number(process.env.FEED_CACHE_TTL_SECONDS ?? 60),
};

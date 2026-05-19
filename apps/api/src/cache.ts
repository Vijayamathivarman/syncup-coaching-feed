import Redis from "ioredis";
import { config } from "./config";

type CacheBackend = {
  get(key: string): Promise<string | null>;
  setex(key: string, ttlSeconds: number, value: string): Promise<void>;
  del(key: string): Promise<void>;
};

const memoryStore = new Map<string, { value: string; expiresAt: number }>();

const memoryCache: CacheBackend = {
  async get(key) {
    const entry = memoryStore.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      memoryStore.delete(key);
      return null;
    }
    return entry.value;
  },
  async setex(key, ttlSeconds, value) {
    memoryStore.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
  },
  async del(key) {
    memoryStore.delete(key);
  },
};

let backend: CacheBackend = memoryCache;

export async function initCache(): Promise<void> {
  const client = new Redis(config.redisUrl, {
    maxRetriesPerRequest: 1,
    connectTimeout: 2000,
    lazyConnect: true,
    retryStrategy: () => null,
  });
  client.on("error", () => undefined);

  try {
    await client.connect();
    await client.ping();
    backend = {
      get: (key) => client.get(key),
      setex: (key, ttl, value) => client.setex(key, ttl, value).then(() => undefined),
      del: (key) => client.del(key).then(() => undefined),
    };
    console.log("Redis connected");
  } catch {
    await client.quit().catch(() => undefined);
    backend = memoryCache;
    console.warn(
      "Redis unavailable — using in-memory cache (install Redis or run docker compose up -d)",
    );
  }
}

export async function getCachedFeed(): Promise<string | null> {
  return backend.get(config.feedCacheKey);
}

export async function setCachedFeed(payload: string): Promise<void> {
  await backend.setex(
    config.feedCacheKey,
    config.feedCacheTtlSeconds,
    payload,
  );
}

export async function invalidateFeedCache(): Promise<void> {
  await backend.del(config.feedCacheKey);
}

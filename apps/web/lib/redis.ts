import { Redis } from "@upstash/redis";

// Upstash Redis, or null when its two variables are not set.
export const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;

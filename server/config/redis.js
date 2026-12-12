import Redis from "ioredis";
import env from "./env.js";

// Lazy connection lets server startup validate configuration before Redis is used.
const redis = new Redis(env.REDIS_URL || "redis://127.0.0.1:6379", {
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  retryStrategy(times) {
    if (times > 3) return null;
    return Math.min(times * 500, 2000);
  }
});

redis.on("connect", () => console.log("Redis connected successfully"));
redis.on("error", (error) => console.error("Redis connection error:", error.message));

export default redis;

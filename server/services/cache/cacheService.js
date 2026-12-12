
import redis from "../../config/redis.js";

// Get cached data
export const getCache = async (key) => {
  try {
    const data = await redis.get(key);

    if (!data) {
      return null;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error("Redis Get Error:", error.message);
    return null;
  }
};

// Store data in Redis
export const setCache = async (key, value, ttl = 300) => {
  try {
    await redis.set(key, JSON.stringify(value), "EX", ttl);

    return true;
  } catch (error) {
    console.error("Redis Set Error:", error.message);
    return false;
  }
};

// Delete cached data
export const deleteCache = async (key) => {
  try {
    await redis.del(key);

    return true;
  } catch (error) {
    console.error("Redis Delete Error:", error.message);
    return false;
  }
};



export const deleteDatasetCache = async (datasetId) => {
  try {
    const pattern = `querypilot:analysis:*:${datasetId}:*`;

    let cursor = "0";

    do {
      const [nextCursor, keys] = await redis.scan(
        cursor,
        "MATCH",
        pattern,
        "COUNT",
        100
      );

      cursor = nextCursor;

      if (keys.length > 0) {
        await redis.del(...keys);
      }

    } while (cursor !== "0");

    return true;

  } catch (error) {
    console.error("Redis Cache Cleanup Error:", error.message);
    return false;
  }
};

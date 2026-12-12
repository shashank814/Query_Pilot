import dotenv from "dotenv";

dotenv.config();

const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: Number(process.env.PORT) || 5000,
  CLIENT_URL: process.env.CLIENT_URL,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  GROQ_API_KEY: process.env.GROQ_API_KEY,
  VOYAGE_API_KEY: process.env.VOYAGE_API_KEY,
  REDIS_URL: process.env.REDIS_URL,
  COOKIE_SAME_SITE: process.env.COOKIE_SAME_SITE,
  UPLOAD_STORAGE_PATH: process.env.UPLOAD_STORAGE_PATH || "uploads"
};

export default env;

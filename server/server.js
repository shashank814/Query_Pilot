import connectDB from "./config/db.js";
import redis from "./config/redis.js";
import env from "./config/env.js";

const requiredEnvironmentVariables = [
  "CLIENT_URL",
  "MONGODB_URI",
  "JWT_ACCESS_SECRET",
  "JWT_REFRESH_SECRET",
  "GROQ_API_KEY",
  "VOYAGE_API_KEY",
  "REDIS_URL"
];

const startServer = async () => {
  try {
    const missingVariables = requiredEnvironmentVariables.filter(
      (key) => !process.env[key]
    );

    if (missingVariables.length > 0) {
      throw new Error(`Missing required environment variables: ${missingVariables.join(", ")}`);
    }

    // Load API routes only after environment validation, so integrations receive valid credentials.
    const { default: app } = await import("./app.js");

    await connectDB();
    await redis.connect();

    const server = app.listen(env.PORT, () => {
      console.log(`QueryPilot server running on port ${env.PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`${signal} received. Shutting down QueryPilot...`);
      server.close(async () => {
        try {
          await redis.quit();
          process.exit(0);
        } catch (error) {
          console.error("Shutdown error:", error.message);
          process.exit(1);
        }
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();

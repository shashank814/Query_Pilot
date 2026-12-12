import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import redis from "./config/redis.js";
import historyRoutes from "./routes/historyRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import datasetRoutes from "./routes/datasetRoutes.js";
import analysisRoutes from "./routes/analysisRoutes.js";
import vectorRoutes from "./routes/vectorRoutes.js";
import env from "./config/env.js";

const app = express();
const normalizeOrigin = (origin) => {
  try {
    return new URL(origin).origin;
  } catch {
    return origin.trim().replace(/\/$/, "");
  }
};
const allowedOrigins = (env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)
  .map(normalizeOrigin);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    // Requests without an Origin header (health checks, server-to-server) are allowed.
    if (!origin || allowedOrigins.includes(normalizeOrigin(origin))) return callback(null, true);
    return callback(new Error("Origin is not allowed by CORS"));
  },
  credentials: true
}));

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "QueryPilot API is running",
    services: {
      server: "running",
      database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
      redis: redis.status === "ready" ? "connected" : "disconnected"
    }
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/datasets", datasetRoutes);
app.use("/api/analysis", analysisRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/vector", vectorRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "API route not found" });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  const statusCode = error.name === "MulterError"
    ? error.code === "LIMIT_FILE_SIZE" ? 413 : 400
    : error.message === "Origin is not allowed by CORS" ? 403 : 500;

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal server error"
  });
});

export default app;

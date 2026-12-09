import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import connectDB from "./config/database.js";

const app = express();

// Core Middlewares
app.use(
  cors({
    origin: [env.CLIENT_URL, env.ADMIN_URL, env.FRONTEND_URL],
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check Endpoint
app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    school: "Al-Hikma Academy",
    shortCode: "AHA",
    currency: "ETB",
    environment: env.NODE_ENV,
    message: "Al-Hikma Academy TypeScript API server is running.",
  });
});

// 404 Not Found Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Unhandled Server Error:", err.message);
  res.status(500).json({
    success: false,
    message: env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

// Connect to MongoDB Atlas, then Start Server
const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    app.listen(env.PORT, () => {
      console.log(`🏫 Al-Hikma Academy Server running on http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server due to database connection error.");
    process.exit(1);
  }
};

startServer();
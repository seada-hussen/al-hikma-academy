import express, { Express, Request, Response } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import connectDB from "./config/database.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";
import adminRoutes from "./routes/admin.routes.js";
import userRoutes from "./routes/user.routes.js";
import teacherRoutes from "./routes/teacher.routes.js";

const app: Express = express();

// Global Middlewares
app.use(
  cors({
    origin: [env.FRONTEND_URL, env.ADMIN_URL],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Health Check
app.get("/api/health", (_req: Request, res: Response) => {
  res.status(200).json({
    message: "API is running",
    version: "1.0.0",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    status: "OK",
  });
});

// API Routes
app.use("/api/admin", adminRoutes);
app.use("/api/users", userRoutes);
app.use("/api/teachers", teacherRoutes);

// Error Handling Middlewares (Must remain after all routes)
app.use(notFound);
app.use(errorHandler);

// Connect to database and start server if DB connects successfully
const startServer = async (): Promise<void> => {
  try {
    const conn = await connectDB();
    if (conn.readyState === 1) {
      console.log("✅ Database connected successfully");
      app.listen(env.PORT, () => {
        console.log(`🚀 Server running on port ${env.PORT}`);
      });
    } else {
      console.error("🚨 Database connection failed");
      process.exit(1);
    }
  } catch (error) {
    console.error("🚨 Failed to start the server", error);
    process.exit(1);
  }
};

startServer();
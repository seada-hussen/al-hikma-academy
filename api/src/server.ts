import express, { Express } from "express";
import cors from "cors";
import { env } from "./config/env.js";
import connectDB from "./config/database.js";

const app: Express = express();

app.use(
  cors({
    origin: [env.FRONTEND_URL, env.ADMIN_URL],
    credentials: true,
  })
);

app.use(express.json());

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
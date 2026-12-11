import mongoose, { Connection } from "mongoose";
import { env } from "./env.js";

const connectDB = async (): Promise<Connection> => {
  try {
    const conn = await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000, // Fail fast after 10s if unreachable
      family: 4, // Force IPv4 (avoids IPv6 DNS timeouts on Windows)
    });
    console.log(`✅ Connected to MONGODB: ${conn.connection.host}`);
    return conn.connection;
  } catch (error) {
    console.error("🚨 MONGODB connection error:", error);
    throw error;
  }
};

export default connectDB;
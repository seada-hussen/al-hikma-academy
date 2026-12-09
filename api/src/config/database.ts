import mongoose, { Connection } from "mongoose";
import { env } from "./env.js";

const connectDB = async (): Promise<Connection> => {
  try {
    await mongoose.connect(env.MONGO_URI);
    console.log(`✅ Connected to MONGODB: ${mongoose.connection.host}`);
    return mongoose.connection;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown database error";
    console.error("🚨 MONGODB connection error:", message);
    throw error;
  }
};

export default connectDB;
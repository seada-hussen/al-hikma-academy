import dotenv from "dotenv";

dotenv.config();

const requiredEnvVars = ["MONGO_URI", "JWT_ACCESS_SECRET", "JWT_REFRESH_SECRET"] as const;

for (const key of requiredEnvVars) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    process.exit(1);
  }
}

export const env = {
  PORT: Number(process.env.PORT) || 5000,
  NODE_ENV: process.env.NODE_ENV || "development",
  MONGO_URI: process.env.MONGO_URI as string,

  // Dual-Token JWT
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as string,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,
  JWT_ACCESS_EXPIRES_IN: process.env.JWT_ACCESS_EXPIRES_IN || "15m",
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || "7d",

  // URLs
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  ADMIN_URL: process.env.ADMIN_URL || "http://localhost:5174",

  // Seed Admin
  ADMIN_NAME: process.env.ADMIN_NAME || "Al-Hikma Director",
  ADMIN_EMAIL: process.env.ADMIN_EMAIL || "admin@alhikmaacademy.edu.et",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "Admin@AlHikma2026",

  // Cloudinary
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || "",
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",

  // Nodemailer
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASS: process.env.EMAIL_PASS || "",

  // Chapa Payment Gateway (ETB)
  CHAPA_SECRET_KEY: process.env.CHAPA_SECRET_KEY || "",
  CHAPA_PUBLIC_KEY: process.env.CHAPA_PUBLIC_KEY || "",
  CHAPA_WEBHOOK_SECRET: process.env.CHAPA_WEBHOOK_SECRET || "",
};
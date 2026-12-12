import bcrypt from "bcryptjs";
import Admin, { IAdmin } from "../models/admin.model.js";
import ENV from "./env.js";

const SALT_ROUNDS = 12;

const seedAdmin = async (): Promise<IAdmin | null> => {
  try {
    const email = ENV.DEFAULT_ADMIN_EMAIL.trim().toLowerCase();
    const rawPassword = ENV.DEFAULT_ADMIN_PASSWORD;

   if (!email || !rawPassword) {
      console.warn(
        "⚠️ DEFAULT_ADMIN_EMAIL or DEFAULT_ADMIN_PASSWORD not set in .env — skipping default admin seed."
      );
      return null;
    }

    if (rawPassword.length < 8) {
      throw new Error(
        "DEFAULT_ADMIN_PASSWORD must be at least 8 characters long."
      );
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log(`👤 Admin already exists: ${existingAdmin.email}`);
      return existingAdmin;
    }

    const hashedPassword = await bcrypt.hash(rawPassword, SALT_ROUNDS);

    const admin = await Admin.create({
      firstName: ENV.DEFAULT_ADMIN_FIRST_NAME.trim(),
      lastName: ENV.DEFAULT_ADMIN_LAST_NAME.trim(),
      email,
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log(`👤 Admin seeded successfully: ${admin.email}`);
    return admin;
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error during admin seed";
    console.error("💥 Failed to seed admin:", message);
    throw error;
  }
};

export default seedAdmin;
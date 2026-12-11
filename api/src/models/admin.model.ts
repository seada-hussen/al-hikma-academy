import { Schema, model, Document, Model } from "mongoose";

export interface IAdmin extends Document {
  firstName: string;
  lastName: string;
  photo?: string;
  email: string;
  password: string;
  phone: string;
  role: "admin" | "super_admin";
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const adminSchema = new Schema<IAdmin>(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      maxlength: [50, "First name must be less than 50 characters"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      maxlength: [50, "Last name must be less than 50 characters"],
    },
    photo: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      maxlength: [100, "Email must be less than 100 characters"],
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      trim: true,
      minlength: [6, "Password must be at least 6 characters long"],
      maxlength: [128, "Password must be less than 128 characters long"],
      select: false,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      unique: true,
      minlength: [10, "Phone number must be 10 digits"],
      maxlength: [10, "Phone number must be 10 digits"],
      match: [/^0[79]\d{8}$/, "Please provide a valid 10-digit Ethiopian phone number (e.g. 09... or 07...)"],
    },
    role: {
      type: String,
      enum: {
        values: ["admin", "super_admin"],
        message: "Role must be either admin or super_admin",
      },
      default: "admin",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Admin: Model<IAdmin> = model<IAdmin>("Admin", adminSchema);

export default Admin;
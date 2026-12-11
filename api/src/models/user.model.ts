import { Schema, model, Document, Model } from "mongoose";

export const USER_ROLES = ["student", "teacher", "guardian"] as const;
export const GENDERS = ["male", "female", "other"] as const;

export type UserRole = (typeof USER_ROLES)[number];
export type Gender = (typeof GENDERS)[number];

export interface IContactInfo {
  phone: string;
  altPhone: string;
  whatsapp: string;
}

export interface IUserAddress {
  street: string;
  city: string;
  region: string;
  postalCode?: string;
  country: string;
}

export interface ISocialMedia {
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  website: string;
}

export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  photo: string;
  contactInfo: IContactInfo;
  role: UserRole;
  gender?: Gender;
  dateOfBirth?: Date;
  address: IUserAddress;
  socialMedia: ISocialMedia;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ethiopianPhoneValidator = {
  validator(value: string): boolean {
    if (!value) return true; // allow empty string default
    return /^0[79]\d{8}$/.test(value);
  },
  message: "Phone number must be a valid 10-digit Ethiopian number (e.g. 09... or 07...)",
};

const userSchema = new Schema<IUser>(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      default: "",
      maxlength: [50, "First name must be less than 50 characters"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
      trim: true,
      default: "",
      maxlength: [50, "Last name must be less than 50 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      lowercase: true,
      maxlength: [100, "Email must be less than 100 characters"],
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      trim: true,
      select: false,
      maxlength: [500, "Password must be less than 500 characters"],
    },
    photo: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Photo URL must be less than 500 characters"],
    },
    contactInfo: {
      phone: {
        type: String,
        trim: true,
        default: "",
        maxlength: [10, "Phone number must be 10 digits"],
        validate: ethiopianPhoneValidator,
      },
      altPhone: {
        type: String,
        trim: true,
        default: "",
        maxlength: [10, "Alternate phone number must be 10 digits"],
        validate: ethiopianPhoneValidator,
      },
      whatsapp: {
        type: String,
        trim: true,
        default: "",
        maxlength: [10, "WhatsApp number must be 10 digits"],
        validate: ethiopianPhoneValidator,
      },
    },
    role: {
      type: String,
      required: [true, "Role is required"],
      enum: {
        values: USER_ROLES,
        message: "Role must be student, teacher, or guardian",
      },
      default: "student",
    },
    gender: {
      type: String,
      enum: {
        values: GENDERS,
        message: "Gender must be male, female, or other",
      },
    },
    dateOfBirth: {
      type: Date,
    },
    address: {
      street: { type: String, trim: true, default: "" },
      city: { type: String, trim: true, default: "" },
      region: { type: String, trim: true, default: "" },
      postalCode: { type: String, trim: true, default: "" },
      country: { type: String, trim: true, default: "Ethiopia" },
    },
    socialMedia: {
      facebook: { type: String, trim: true, default: "" },
      twitter: { type: String, trim: true, default: "" },
      instagram: { type: String, trim: true, default: "" },
      linkedin: { type: String, trim: true, default: "" },
      youtube: { type: String, trim: true, default: "" },
      website: { type: String, trim: true, default: "" },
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

const User: Model<IUser> = model<IUser>("User", userSchema);

export default User;
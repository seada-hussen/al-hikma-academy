import { Schema, model, Document, Model } from "mongoose";

export type AnnouncementCategory = "general" | "academic" | "disciplinary" | "other";
export type AnnouncementSeverity = "low" | "medium" | "high";
export type TargetAudience = "all" | "students" | "teachers" | "guardians" | "other";

export interface IAnnouncement extends Document {
  title: string;
  description: string;
  category: AnnouncementCategory[];
  severity: AnnouncementSeverity[];
  targetAudience: TargetAudience[];
  createdAt: Date;
  updatedAt: Date;
}

const announcementSchema = new Schema<IAnnouncement>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [50, "Title cannot exceed 50 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    category: [
      {
        type: String,
        enum: {
          values: ["general", "academic", "disciplinary", "other"],
          message: "Category must be general, academic, disciplinary, or other",
        },
      },
    ],
    severity: [
      {
        type: String,
        enum: {
          values: ["low", "medium", "high"],
          message: "Severity must be low, medium, or high",
        },
      },
    ],
    targetAudience: [
      {
        type: String,
        enum: {
          values: ["all", "students", "teachers", "guardians", "other"],
          message: "Target audience must be all, students, teachers, guardians, or other",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Announcement: Model<IAnnouncement> = model<IAnnouncement>(
  "Announcement",
  announcementSchema
);

export default Announcement;
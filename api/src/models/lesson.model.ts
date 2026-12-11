import { Schema, model, Document, Model, Types } from "mongoose";

export interface ILesson extends Document {
  title: string;
  subject: string;
  course: Types.ObjectId | null;
  class: Types.ObjectId;
  teacher: Types.ObjectId;
  scheduledAt: Date;
  durationMinutes: number;
  materials: string[];
  notes: string;
  teacherNotes: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const lessonSchema = new Schema<ILesson>(
  {
    title: {
      type: String,
      required: [true, "Lesson title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
      maxlength: [50, "Subject cannot exceed 50 characters"],
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      default: null,
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "Class",
      required: [true, "Class is required"],
    },
    teacher: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: [true, "Teacher is required"],
    },
    scheduledAt: {
      type: Date,
      required: [true, "Scheduled date and time are required"],
    },
    durationMinutes: {
      type: Number,
      required: [true, "Duration is required"],
      min: [1, "Duration must be at least 1 minute"],
      max: [480, "Duration cannot exceed 480 minutes"],
    },
    materials: {
      type: [String],
      default: [],
      validate: {
        validator(value: unknown): boolean {
          return (
            Array.isArray(value) &&
            value.length <= 10 &&
            value.every(
              (item) =>
                typeof item === "string" &&
                item.trim().length > 0 &&
                item.length <= 500
            )
          );
        },
        message: "Materials must be up to 10 non-empty file URL strings",
      },
    },
    notes: {
      type: String,
      trim: true,
      default: "",
      maxlength: [5000, "Notes cannot exceed 5000 characters"],
    },
    teacherNotes: {
      type: String,
      trim: true,
      default: "",
      maxlength: [1000, "Teacher notes cannot exceed 1000 characters"],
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

// Compound Indexes
lessonSchema.index({ teacher: 1, scheduledAt: -1 });
lessonSchema.index({ class: 1, scheduledAt: -1 });
lessonSchema.index({ course: 1, scheduledAt: -1 });

const Lesson: Model<ILesson> = model<ILesson>("Lesson", lessonSchema);

export default Lesson;
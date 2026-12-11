import { Schema, model, Document, Model, Types } from "mongoose";

export interface IHomework extends Document {
  title: string;
  subject: string;
  course: Types.ObjectId | null;
  class: Types.ObjectId;
  teacher: Types.ObjectId;
  dueDate: Date;
  instructions: string;
  materials: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const homeworkSchema = new Schema<IHomework>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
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
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
    instructions: {
      type: String,
      trim: true,
      default: "",
      maxlength: [5000, "Instructions cannot exceed 5000 characters"],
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
homeworkSchema.index({ teacher: 1, dueDate: -1 });
homeworkSchema.index({ class: 1, dueDate: -1 });
homeworkSchema.index({ course: 1, dueDate: -1 });

const Homework: Model<IHomework> = model<IHomework>("Homework", homeworkSchema);

export default Homework;
import { Schema, model, Document, Model } from "mongoose";

export type AssignmentType = "Assignment" | "Quiz" | "Exam" | "Other";
export type AssignmentStatus = "Active" | "Inactive";

export interface IAssignment extends Document {
  assignmentName: string;
  assignmentDescription: string;
  assignmentType: AssignmentType;
  assignmentScore: number;
  assignmentStatus: AssignmentStatus;
  assignmentCoverImage: string;
  assignmentIsActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const assignmentSchema = new Schema<IAssignment>(
  {
    assignmentName: {
      type: String,
      required: [true, "Assignment name is required"],
      trim: true,
      maxlength: [50, "Assignment name must be less than 50 characters"],
    },
    assignmentDescription: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Assignment description must be less than 500 characters"],
    },
    assignmentType: {
      type: String,
      enum: {
        values: ["Assignment", "Quiz", "Exam", "Other"],
        message: "Assignment type must be Assignment, Quiz, Exam, or Other",
      },
      default: "Assignment",
    },
    assignmentScore: {
      type: Number,
      min: [0, "Score cannot be less than 0"],
      max: [100, "Score cannot exceed 100"],
      default: 0,
    },
    assignmentStatus: {
      type: String,
      enum: {
        values: ["Active", "Inactive"],
        message: "Assignment status must be Active or Inactive",
      },
      default: "Active",
    },
    assignmentCoverImage: {
      type: String,
      trim: true,
      default: "",
      maxlength: [200, "Assignment cover image URL must be less than 200 characters"],
    },
    assignmentIsActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Assignment: Model<IAssignment> = model<IAssignment>(
  "Assignment",
  assignmentSchema
);

export default Assignment;
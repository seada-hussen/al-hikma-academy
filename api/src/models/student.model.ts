import { Schema, model, Document, Model, Types } from "mongoose";

export const STUDENT_ID_TYPES = [
  "National ID",
  "Passport",
  "Driver's License",
  "Kebele ID",
  "School ID",
  "Other",
] as const;

export type StudentIdType = (typeof STUDENT_ID_TYPES)[number];

export interface IStudentIdentification {
  front: string;
  back: string;
}

export interface IStudent extends Document {
  user: Types.ObjectId;
  idType: StudentIdType;
  idPhoto: string;
  identification: IStudentIdentification;
  class?: Types.ObjectId;
  guardian?: Types.ObjectId;
  emergencyContact: string;
  assignments: Types.ObjectId[];
  announcements: Types.ObjectId[];
  events: Types.ObjectId[];
  resources: Types.ObjectId[];
  exams: Types.ObjectId[];
  quizzes: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<IStudent>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      unique: true,
    },
    idType: {
      type: String,
      required: [true, "ID type is required"],
      enum: {
        values: STUDENT_ID_TYPES,
        message:
          "ID type must be National ID, Passport, Driver's License, Kebele ID, School ID, or Other",
      },
      default: "National ID",
    },
    // Legacy single-document field; prefer identification.front/back
    idPhoto: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "ID photo must be less than 500 characters"],
    },
    identification: {
      front: {
        type: String,
        trim: true,
        default: "",
      },
      back: {
        type: String,
        trim: true,
        default: "",
      },
    },
    class: {
      type: Schema.Types.ObjectId,
      ref: "Class",
    },
    guardian: {
      type: Schema.Types.ObjectId,
      ref: "Guardian",
    },
    emergencyContact: {
      type: String,
      required: [true, "Emergency contact is required"],
      trim: true,
      minlength: [10, "Emergency contact must be 10 digits"],
      maxlength: [10, "Emergency contact must be 10 digits"],
      match: [
        /^0[79]\d{8}$/,
        "Emergency contact must be a valid 10-digit Ethiopian phone number (e.g. 09... or 07...)",
      ],
    },
    assignments: [
      {
        type: Schema.Types.ObjectId,
        ref: "Assignment",
      },
    ],
    announcements: [
      {
        type: Schema.Types.ObjectId,
        ref: "Announcement",
      },
    ],
    events: [
      {
        type: Schema.Types.ObjectId,
        ref: "Event",
      },
    ],
    resources: [
      {
        type: Schema.Types.ObjectId,
        ref: "Resource",
      },
    ],
    exams: [
      {
        type: Schema.Types.ObjectId,
        ref: "Exam",
      },
    ],
    quizzes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Quiz",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Student: Model<IStudent> = model<IStudent>("Student", studentSchema);

export default Student;
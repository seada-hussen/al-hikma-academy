import { Schema, model, Document, Model, Types } from "mongoose";

export const EXAM_TYPES = [
  "midterm",
  "final",
  "quiz",
  "unit_test",
  "other",
] as const;

export const EXAM_STATUSES = [
  "scheduled",
  "ongoing",
  "completed",
  "cancelled",
] as const;

export type ExamType = (typeof EXAM_TYPES)[number];
export type ExamStatus = (typeof EXAM_STATUSES)[number];

export interface IExamResult {
  student: Types.ObjectId;
  marksObtained: number;
  grade: string;
  remarks: string;
  isAbsent: boolean;
}

export interface IExam extends Document {
  title: string;
  description: string;
  subject: string;
  examType: ExamType;
  class: Types.ObjectId;
  teacher: Types.ObjectId;
  students: Types.ObjectId[];
  examDate: Date;
  startTime: string;
  endTime: string;
  duration: number;
  venue: string;
  totalMarks: number;
  passingMarks: number;
  instructions: string;
  status: ExamStatus;
  results: IExamResult[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const resultSchema = new Schema<IExamResult>(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: [true, "Student is required"],
    },
    marksObtained: {
      type: Number,
      required: [true, "Marks obtained is required"],
      min: [0, "Marks obtained cannot be negative"],
    },
    grade: {
      type: String,
      trim: true,
      default: "",
    },
    remarks: {
      type: String,
      trim: true,
      default: "",
    },
    isAbsent: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: false,
  }
);

const examSchema = new Schema<IExam>(
  {
    title: {
      type: String,
      required: [true, "Exam title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    subject: {
      type: String,
      required: [true, "Subject is required"],
      trim: true,
    },
    examType: {
      type: String,
      required: [true, "Exam type is required"],
      enum: {
        values: EXAM_TYPES,
        message: "Exam type must be midterm, final, quiz, unit_test, or other",
      },
      default: "other",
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
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    examDate: {
      type: Date,
      required: [true, "Exam date is required"],
    },
    startTime: {
      type: String,
      trim: true,
      required: [true, "Start time is required"],
    },
    endTime: {
      type: String,
      trim: true,
      required: [true, "End time is required"],
    },
    duration: {
      type: Number,
      required: [true, "Duration is required"],
      min: [1, "Duration must be at least 1 minute"],
    },
    venue: {
      type: String,
      trim: true,
      default: "",
    },
    totalMarks: {
      type: Number,
      required: [true, "Total marks are required"],
      min: [0, "Total marks cannot be negative"],
    },
    passingMarks: {
      type: Number,
      required: [true, "Passing marks are required"],
      min: [0, "Passing marks cannot be negative"],
    },
    instructions: {
      type: String,
      trim: true,
      default: "",
    },
    status: {
      type: String,
      enum: {
        values: EXAM_STATUSES,
        message: "Status must be scheduled, ongoing, completed, or cancelled",
      },
      default: "scheduled",
    },
    results: [resultSchema],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Exam: Model<IExam> = model<IExam>("Exam", examSchema);

export default Exam;

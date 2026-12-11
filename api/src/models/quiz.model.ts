import { Schema, model, Document, Model, Types } from "mongoose";

export const QUIZ_TYPES = ["Quiz", "Assignment", "Exam", "Other"] as const;
export const QUIZ_STATUSES = ["Active", "Inactive"] as const;

export type QuizType = (typeof QUIZ_TYPES)[number];
export type QuizStatus = (typeof QUIZ_STATUSES)[number];

export interface IQuiz extends Document {
  quizName: string;
  quizDescription: string;
  quizType: QuizType;
  quizQuestions: Types.ObjectId[];
  quizAnswers: Types.ObjectId[];
  quizScore: number;
  quizStatus: QuizStatus;
  quizCoverImage: string;
  quizIsActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const quizSchema = new Schema<IQuiz>(
  {
    quizName: {
      type: String,
      required: [true, "Quiz name is required"],
      trim: true,
      maxlength: [50, "Quiz name must be less than 50 characters"],
    },
    quizDescription: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Quiz description must be less than 500 characters"],
    },
    quizType: {
      type: String,
      enum: {
        values: QUIZ_TYPES,
        message: "Quiz type must be Quiz, Assignment, Exam, or Other",
      },
      default: "Quiz",
    },
    quizQuestions: [
      {
        type: Schema.Types.ObjectId,
        ref: "Question",
      },
    ],
    quizAnswers: [
      {
        type: Schema.Types.ObjectId,
        ref: "Answer",
      },
    ],
    quizScore: {
      type: Number,
      min: [0, "Quiz score cannot be less than 0"],
      max: [100, "Quiz score cannot exceed 100"],
      default: 0,
    },
    quizStatus: {
      type: String,
      enum: {
        values: QUIZ_STATUSES,
        message: "Quiz status must be Active or Inactive",
      },
      default: "Active",
    },
    quizCoverImage: {
      type: String,
      trim: true,
      default: "",
      maxlength: [200, "Quiz cover image must be less than 200 characters"],
    },
    quizIsActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Quiz: Model<IQuiz> = model<IQuiz>("Quiz", quizSchema);

export default Quiz;
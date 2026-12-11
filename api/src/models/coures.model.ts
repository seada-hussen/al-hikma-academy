import { Schema, model, Document, Model, Types } from "mongoose";

export const COURSE_TYPES = ["Core", "Elective", "Optional"] as const;
export const COURSE_STATUSES = ["Active", "Inactive"] as const;

export type CourseType = (typeof COURSE_TYPES)[number];
export type CourseStatus = (typeof COURSE_STATUSES)[number];

export interface ICourse extends Document {
  courseName: string;
  courseCode: string;
  courseDescription: string;
  courseType: CourseType;
  courseStatus: CourseStatus;
  courseTeachers: Types.ObjectId[];
  courseStudents: Types.ObjectId[];
  courseClass?: Types.ObjectId;
  courseSubjects: Types.ObjectId[];
  courseMaterials: Types.ObjectId[];
  courseAssignments: Types.ObjectId[];
  courseQuizzes: Types.ObjectId[];
  courseExams: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new Schema<ICourse>(
  {
    courseName: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
      maxlength: [50, "Course name must be less than 50 characters"],
    },
    courseCode: {
      type: String,
      required: [true, "Course code is required"],
      trim: true,
      uppercase: true,
      maxlength: [10, "Course code must be less than 10 characters"],
    },
    courseDescription: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Course description must be less than 500 characters"],
    },
    courseType: {
      type: String,
      enum: {
        values: COURSE_TYPES,
        message: "Course type must be Core, Elective, or Optional",
      },
      default: "Core",
    },
    courseStatus: {
      type: String,
      enum: {
        values: COURSE_STATUSES,
        message: "Course status must be Active or Inactive",
      },
      default: "Active",
    },
    courseTeachers: [
      {
        type: Schema.Types.ObjectId,
        ref: "Teacher",
      },
    ],
    courseStudents: [
      {
        type: Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    courseClass: {
      type: Schema.Types.ObjectId,
      ref: "Class",
    },
    courseSubjects: [
      {
        type: Schema.Types.ObjectId,
        ref: "Subject",
      },
    ],
    courseMaterials: [
      {
        type: Schema.Types.ObjectId,
        ref: "Material",
      },
    ],
    courseAssignments: [
      {
        type: Schema.Types.ObjectId,
        ref: "Assignment",
      },
    ],
    courseQuizzes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Quiz",
      },
    ],
    courseExams: [
      {
        type: Schema.Types.ObjectId,
        ref: "Exam",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Course: Model<ICourse> = model<ICourse>("Course", courseSchema);

export default Course;
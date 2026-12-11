import { Schema, model, Document, Model, Types } from "mongoose";

export const ATTENDANCE_STATUSES = ["present", "absent", "late", "excused"] as const;
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export interface IAttendance extends Document {
  lesson: Types.ObjectId;
  student: Types.ObjectId;
  class: Types.ObjectId;
  teacher: Types.ObjectId;
  status: AttendanceStatus;
  note: string;
  markedBy: Types.ObjectId;
  markedAt: Date;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

const attendanceSchema = new Schema<IAttendance>(
  {
    lesson: {
      type: Schema.Types.ObjectId,
      ref: "Lesson",
      required: [true, "Lesson is required"],
    },
    student: {
      type: Schema.Types.ObjectId,
      ref: "Student",
      required: [true, "Student is required"],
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
    status: {
      type: String,
      enum: {
        values: ATTENDANCE_STATUSES,
        message: "Status must be present, absent, late, or excused",
      },
      required: [true, "Attendance status is required"],
    },
    note: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Note cannot exceed 500 characters"],
    },
    markedBy: {
      type: Schema.Types.ObjectId,
      ref: "Teacher",
      required: [true, "MarkedBy teacher is required"],
    },
    markedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    date: {
      type: Date,
      required: [true, "Attendance date is required"],
    },
  },
  {
    timestamps: true,
  }
);

// Compound Indexes
attendanceSchema.index({ lesson: 1, student: 1 }, { unique: true });
attendanceSchema.index({ student: 1, date: -1 });
attendanceSchema.index({ class: 1, date: -1 });
attendanceSchema.index({ teacher: 1, date: -1 });

const Attendance: Model<IAttendance> = model<IAttendance>(
  "Attendance",
  attendanceSchema
);

export default Attendance;
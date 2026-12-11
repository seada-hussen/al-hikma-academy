import { Schema, model, Document, Model, Types } from "mongoose";

export interface IQualificationDoc {
  title: string;
  document: string;
}

export interface ITeacherIdentification {
  type: string;
  front: string;
  back: string;
}

export interface ITeacher extends Document {
  user: Types.ObjectId;
  students: Types.ObjectId[];
  classes: Types.ObjectId[];
  assignments: Types.ObjectId[];
  announcements: Types.ObjectId[];
  events: Types.ObjectId[];
  qualifications: IQualificationDoc[];
  identification: ITeacherIdentification;
  createdAt: Date;
  updatedAt: Date;
}

const qualificationDocSchema = new Schema<IQualificationDoc>(
  {
    title: {
      type: String,
      trim: true,
      default: "",
    },
    document: {
      type: String,
      trim: true,
      required: [true, "Qualification document URL is required"],
    },
  },
  {
    _id: false,
  }
);

const teacherSchema = new Schema<ITeacher>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      unique: true,
    },
    students: [
      {
        type: Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    classes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Class",
      },
    ],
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
    qualifications: {
      type: [qualificationDocSchema],
      required: [true, "At least one qualification document is required"],
      validate: {
        validator: (docs: unknown): boolean =>
          Array.isArray(docs) && docs.length >= 1 && docs.length <= 3,
        message: "Provide between 1 and 3 qualification documents",
      },
    },
    identification: {
      type: {
        type: String,
        trim: true,
        default: "",
      },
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
  },
  {
    timestamps: true,
  }
);

const Teacher: Model<ITeacher> = model<ITeacher>("Teacher", teacherSchema);

export default Teacher;
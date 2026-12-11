import { Schema, model, Document, Model, Types } from "mongoose";

export const COMPLAINT_CATEGORIES = [
  "bullying",
  "harassment",
  "cyberbullying",
  "discrimination",
  "other",
] as const;

export const COMPLAINT_SEVERITIES = ["low", "medium", "high"] as const;

export const COMPLAINT_STATUSES = [
  "pending",
  "in_progress",
  "resolved",
] as const;

export type ComplaintCategory = (typeof COMPLAINT_CATEGORIES)[number];
export type ComplaintSeverity = (typeof COMPLAINT_SEVERITIES)[number];
export type ComplaintStatus = (typeof COMPLAINT_STATUSES)[number];

export interface IComplaint extends Document {
  title: string;
  description: string;
  category: ComplaintCategory[];
  severity: ComplaintSeverity[];
  status: ComplaintStatus[];
  reporter?: Types.ObjectId;
  witnesses: string;
  reportedParty: string;
  photoEvidence: string[];
  dateFiled: Date;
  dateResolved?: Date;
  resolutionNotes: string;
  resolutionDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const complaintSchema = new Schema<IComplaint>(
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
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    category: [
      {
        type: String,
        enum: {
          values: COMPLAINT_CATEGORIES,
          message:
            "Category must be bullying, harassment, cyberbullying, discrimination, or other",
        },
      },
    ],
    severity: [
      {
        type: String,
        enum: {
          values: COMPLAINT_SEVERITIES,
          message: "Severity must be low, medium, or high",
        },
      },
    ],
    status: [
      {
        type: String,
        enum: {
          values: COMPLAINT_STATUSES,
          message: "Status must be pending, in_progress, or resolved",
        },
        default: "pending",
      },
    ],
    // Profile ID of Student, Teacher, or Guardian (hydrated in controllers)
    reporter: {
      type: Schema.Types.ObjectId,
    },
    witnesses: {
      type: String,
      trim: true,
      default: "",
      maxlength: [200, "Witnesses cannot exceed 200 characters"],
    },
    reportedParty: {
      type: String,
      trim: true,
      default: "",
      maxlength: [50, "Reported party cannot exceed 50 characters"],
    },
    photoEvidence: [
      {
        type: String,
        trim: true,
        default: "",
      },
    ],
    dateFiled: {
      type: Date,
      required: [true, "Date filed is required"],
      default: Date.now,
    },
    dateResolved: {
      type: Date,
      required: false,
    },
    resolutionNotes: {
      type: String,
      trim: true,
      default: "",
    },
    resolutionDate: {
      type: Date,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const Complaint: Model<IComplaint> = model<IComplaint>(
  "Complaint",
  complaintSchema
);

const complaintModel = {
  COMPLAINT_CATEGORIES,
  COMPLAINT_SEVERITIES,
  COMPLAINT_STATUSES,
};
export default Complaint;
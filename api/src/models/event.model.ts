import { Schema, model, Document, Model, Types } from "mongoose";

export interface IEvent extends Document {
  title: string;
  description: string;
  startDate: Date;
  startTime: Date;
  endDate: Date;
  endTime: Date;
  location: string;
  attendees: Types.ObjectId[];
  organizers: Types.ObjectId[];
  classes: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    startTime: {
      type: Date,
      required: [true, "Start time is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    endTime: {
      type: Date,
      required: [true, "End time is required"],
    },
    location: {
      type: String,
      trim: true,
      default: "",
    },
    attendees: [
      {
        type: Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    organizers: [
      {
        type: Schema.Types.ObjectId,
        ref: "Teacher",
      },
    ],
    classes: [
      {
        type: Schema.Types.ObjectId,
        ref: "Class",
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Event: Model<IEvent> = model<IEvent>("Event", eventSchema);

export default Event;
import { Schema, model, Document, Model } from "mongoose";

export const RESOURCE_TYPES = [
  "Document",
  "Video",
  "Audio",
  "Image",
  "Other",
] as const;

export type ResourceType = (typeof RESOURCE_TYPES)[number];

export interface IResource extends Document {
  resourceName: string;
  resourceDescription: string;
  resourceType: ResourceType;
  resourceUrl: string;
  resourceIsActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const resourceSchema = new Schema<IResource>(
  {
    resourceName: {
      type: String,
      required: [true, "Resource name is required"],
      trim: true,
      maxlength: [50, "Resource name must be less than 50 characters"],
    },
    resourceDescription: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Resource description must be less than 500 characters"],
    },
    resourceType: {
      type: String,
      enum: {
        values: RESOURCE_TYPES,
        message: "Resource type must be Document, Video, Audio, Image, or Other",
      },
      default: "Document",
    },
    resourceUrl: {
      type: String,
      required: [true, "Resource URL is required"],
      trim: true,
      maxlength: [200, "Resource URL must be less than 200 characters"],
    },
    resourceIsActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Resource: Model<IResource> = model<IResource>("Resource", resourceSchema);

export default Resource;
import mongoose, { Schema, type InferSchemaType } from "mongoose";
import type { FeedItem } from "@syncup/shared";

const feedSchema = new Schema(
  {
    message: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true, default: "Coach" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

export type FeedDocument = InferSchemaType<typeof feedSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
};

export const FeedModel = mongoose.model("Feed", feedSchema);

export function toFeedItem(doc: FeedDocument): FeedItem {
  return {
    id: doc._id.toString(),
    message: doc.message,
    author: doc.author,
    createdAt: doc.createdAt.toISOString(),
  };
}

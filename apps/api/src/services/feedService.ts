import type { CreateFeedBody, FeedItem, FeedResponse } from "@syncup/shared";
import { FeedModel, toFeedItem } from "../models/Feed";
import {
  getCachedFeed,
  invalidateFeedCache,
  setCachedFeed,
} from "../cache";

export async function getFeed(): Promise<FeedResponse> {
  const cached = await getCachedFeed();
  if (cached) {
    return JSON.parse(cached) as FeedResponse;
  }

  const docs = await FeedModel.find().sort({ createdAt: -1 }).lean();
  const items: FeedItem[] = docs.map((doc) =>
    toFeedItem({
      _id: doc._id,
      message: doc.message,
      author: doc.author,
      createdAt: doc.createdAt,
    } as Parameters<typeof toFeedItem>[0]),
  );

  const response: FeedResponse = { items };
  await setCachedFeed(JSON.stringify(response));
  return response;
}

export async function createFeed(body: CreateFeedBody): Promise<FeedItem> {
  const message = body.message?.trim();
  if (!message) {
    throw new Error("Message is required");
  }

  const author = body.author?.trim() || "Coach";
  const doc = await FeedModel.create({ message, author });
  await invalidateFeedCache();
  return toFeedItem(doc);
}

import type { CreateFeedBody, FeedItem, FeedResponse } from "@syncup/shared";
import { apiUrl } from "./config";

export async function fetchFeed(): Promise<FeedResponse> {
  const res = await fetch(`${apiUrl}/feed`, { cache: "no-store" });
  if (!res.ok) {
    throw new Error("Failed to load feed");
  }
  return res.json() as Promise<FeedResponse>;
}

export async function createFeed(body: CreateFeedBody): Promise<FeedItem> {
  const res = await fetch(`${apiUrl}/feed`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = (await res.json()) as FeedItem | { error?: string };
  if (!res.ok) {
    const message =
      "error" in data && data.error ? data.error : "Failed to create post";
    throw new Error(message);
  }
  return data as FeedItem;
}

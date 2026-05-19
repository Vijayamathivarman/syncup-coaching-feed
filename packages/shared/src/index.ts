export interface FeedItem {
  id: string;
  message: string;
  author: string;
  createdAt: string;
}

export interface FeedResponse {
  items: FeedItem[];
}

export interface CreateFeedBody {
  message: string;
  author?: string;
}

export const SOCKET_EVENTS = {
  FEED_NEW: "feed:new",
} as const;

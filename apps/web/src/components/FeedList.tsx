"use client";

import type { FeedItem } from "@syncup/shared";
import { formatDate } from "@/lib/feedUtils";

type FeedListProps = {
  items: FeedItem[];
  loading: boolean;
  error: string | null;
};

export function FeedList({ items, loading, error }: FeedListProps) {
  if (loading) {
    return <p className="status">Loading coaching feed…</p>;
  }

  if (error) {
    return <p className="status error">{error}</p>;
  }

  if (items.length === 0) {
    return <p className="status">No posts yet. Add one from the admin page.</p>;
  }

  return (
    <ul className="feed-list">
      {items.map((item) => (
        <li key={item.id} className="feed-card">
          <p className="feed-message">{item.message}</p>
          <div className="feed-meta">
            <span>{item.author}</span>
            <time dateTime={item.createdAt}>{formatDate(item.createdAt)}</time>
          </div>
        </li>
      ))}
    </ul>
  );
}

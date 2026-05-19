"use client";

import { useCallback, useEffect, useState } from "react";
import type { FeedItem } from "@syncup/shared";
import { fetchFeed } from "@/lib/api";
import { mergeFeedItem } from "@/lib/feedUtils";
import { useFeedSocket } from "@/hooks/useFeedSocket";
import { FeedList } from "./FeedList";

export function HomeFeed() {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadFeed = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { items: feedItems } = await fetchFeed();
      setItems(feedItems);
    } catch {
      setError("Could not load feed. Is the API running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed();
  }, [loadFeed]);

  const handleNew = useCallback((item: FeedItem) => {
    setItems((prev) => mergeFeedItem(prev, item));
  }, []);

  const handleResync = useCallback((synced: FeedItem[]) => {
    setItems(synced);
  }, []);

  useFeedSocket({ onItem: handleNew, onResync: handleResync });

  return <FeedList items={items} loading={loading} error={error} />;
}

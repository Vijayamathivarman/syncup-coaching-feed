import type { FeedItem } from "@syncup/shared";

export function mergeFeedItem(
  items: FeedItem[],
  incoming: FeedItem,
): FeedItem[] {
  if (items.some((item) => item.id === incoming.id)) {
    return items;
  }
  return [incoming, ...items];
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleString();
}

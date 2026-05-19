"use client";

import { useEffect } from "react";
import { io, type Socket } from "socket.io-client";
import type { FeedItem } from "@syncup/shared";
import { SOCKET_EVENTS } from "@syncup/shared";
import { socketUrl } from "@/lib/config";
import { fetchFeed } from "@/lib/api";
import { mergeFeedItem } from "@/lib/feedUtils";

type UseFeedSocketOptions = {
  onItem: (item: FeedItem) => void;
  onResync: (items: FeedItem[]) => void;
  enabled?: boolean;
};

let socket: Socket | null = null;

function getSocket(): Socket {
  if (!socket) {
    socket = io(socketUrl, {
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });
  }
  return socket;
}

export function useFeedSocket({
  onItem,
  onResync,
  enabled = true,
}: UseFeedSocketOptions): void {
  useEffect(() => {
    if (!enabled) return;

    const client = getSocket();

    const handleNew = (item: FeedItem) => {
      onItem(item);
    };

    const handleReconnect = async () => {
      try {
        const { items } = await fetchFeed();
        onResync(items);
      } catch {
        // keep existing list on resync failure
      }
    };

    client.on(SOCKET_EVENTS.FEED_NEW, handleNew);
    client.on("connect", handleReconnect);

    if (!client.connected) {
      client.connect();
    }

    return () => {
      client.off(SOCKET_EVENTS.FEED_NEW, handleNew);
      client.off("connect", handleReconnect);
    };
  }, [enabled, onItem, onResync]);
}

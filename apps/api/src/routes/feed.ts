import { Router, type Request, type Response } from "express";
import type { CreateFeedBody } from "@syncup/shared";
import { SOCKET_EVENTS } from "@syncup/shared";
import { createFeed, getFeed } from "../services/feedService";
import type { Server as SocketServer } from "socket.io";

export function createFeedRouter(io: SocketServer): Router {
  const router = Router();

  router.get("/feed", async (_req: Request, res: Response) => {
    try {
      const data = await getFeed();
      res.json(data);
    } catch (err) {
      console.error("GET /feed error:", err);
      res.status(500).json({ error: "Failed to fetch feed" });
    }
  });

  router.post("/feed", async (req: Request, res: Response) => {
    try {
      const body = req.body as CreateFeedBody;
      const item = await createFeed(body);
      io.emit(SOCKET_EVENTS.FEED_NEW, item);
      res.status(201).json(item);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create feed";
      const status = message === "Message is required" ? 400 : 500;
      console.error("POST /feed error:", err);
      res.status(status).json({ error: message });
    }
  });

  return router;
}

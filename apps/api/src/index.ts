import http from "http";
import cors from "cors";
import express from "express";
import { Server as SocketServer } from "socket.io";
import { config } from "./config";
import { initCache } from "./cache";
import { connectDb } from "./db";
import { createFeedRouter } from "./routes/feed";

async function main(): Promise<void> {
  await connectDb();
  await initCache();

  const app = express();
  const server = http.createServer(app);

  const io = new SocketServer(server, {
    cors: {
      origin: config.corsOrigin,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);
    socket.on("disconnect", (reason) => {
      console.log("Socket disconnected:", socket.id, reason);
    });
  });

  app.use(
    cors({
      origin: config.corsOrigin,
    }),
  );
  app.use(express.json());
  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.use(createFeedRouter(io));

  server.listen(config.port, () => {
    console.log(`API listening on http://localhost:${config.port}`);
  });
}

main().catch((err) => {
  console.error("Failed to start API:", err);
  process.exit(1);
});

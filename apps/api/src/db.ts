import mongoose from "mongoose";
import { config } from "./config";

export async function connectDb(): Promise<void> {
  if (config.mongodbUri === "memory") {
    await connectMemoryDb();
    return;
  }

  try {
    await mongoose.connect(config.mongodbUri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log("MongoDB connected");
    return;
  } catch (err) {
    if (process.env.NODE_ENV === "production") {
      throw err;
    }
    console.warn(
      "Local MongoDB unavailable — starting in-memory database for development",
    );
    await connectMemoryDb();
  }
}

async function connectMemoryDb(): Promise<void> {
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const memoryServer = await MongoMemoryServer.create();
  const uri = memoryServer.getUri();
  await mongoose.connect(uri);
  console.log("In-memory MongoDB connected (dev only)");
}

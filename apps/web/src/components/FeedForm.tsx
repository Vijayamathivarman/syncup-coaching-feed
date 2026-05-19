"use client";

import { FormEvent, useState } from "react";
import { createFeed } from "@/lib/api";

type FeedFormProps = {
  onCreated?: () => void;
};

export function FeedForm({ onCreated }: FeedFormProps) {
  const [message, setMessage] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      await createFeed({
        message,
        author: author.trim() || undefined,
      });
      setMessage("");
      setSuccess(true);
      onCreated?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="feed-form" onSubmit={handleSubmit}>
      <label>
        Message
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={4}
          placeholder="Share a coaching tip…"
        />
      </label>
      <label>
        Author (optional)
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Coach"
        />
      </label>
      {error && <p className="status error">{error}</p>}
      {success && <p className="status success">Post published!</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Publishing…" : "Publish"}
      </button>
    </form>
  );
}

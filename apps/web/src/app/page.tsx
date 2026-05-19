import { HomeFeed } from "@/components/HomeFeed";

export default function HomePage() {
  return (
    <>
      <h1 className="page-title">Coaching Feed</h1>
      <p className="page-subtitle">
        Live updates — no refresh needed.
      </p>
      <HomeFeed />
    </>
  );
}

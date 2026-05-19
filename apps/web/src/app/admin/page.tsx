import { FeedForm } from "@/components/FeedForm";

export default function AdminPage() {
  return (
    <>
      <h1 className="page-title">Admin</h1>
      <p className="page-subtitle">Publish a new coaching post.</p>
      <FeedForm />
    </>
  );
}

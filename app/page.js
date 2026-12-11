import Link from "next/link";

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="card welcome-card">
        <p className="eyebrow">Student management</p>
        <h1>Welcome to student_management</h1>
        <p className="muted">
          Start by creating the first administrator account. Registration closes
          automatically after that account is created.
        </p>
        <Link className="primary-link" href="/admin/register">
          Set up administrator
        </Link>
      </section>
    </main>
  );
}

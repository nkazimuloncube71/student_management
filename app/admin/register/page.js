
import Link from "next/link";
import { prisma } from "../../../lib/prisma.js";

export const dynamic = "force-dynamic";

export default async function AdminRegistrationPage() {
  const adminExists = (await prisma.admin.count()) > 0;

  return (
    <main className="page-shell">
      <section className="card registration-card">
        <p className="eyebrow">Initial setup</p>
        <h1>Administrator registration</h1>

        {adminExists ? (
          <>
            <strong>Registration is closed.</strong>
            <p className="muted">
              Your administrator account has already been created.
            </p>

            <Link href="/admin/login" className="primary-link">
              Continue to Dashboard →
            </Link>
          </>
        ) : (
          <p>Please complete administrator registration.</p>
        )}
      </section>
    </main>
  );
}

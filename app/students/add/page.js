import Navbar from "../../components/navbar.js";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "../../../lib/prisma.js";
import { getSession } from "../../../lib/session.js";
import AddStudentForm from "./add-student-form.js";

export const dynamic = "force-dynamic";

export default async function AddStudentPage() {
  const session = await getSession();

  if (!session) redirect("/admin/login");

  const admin = await prisma.admin.findUnique({
    where: { id: session.adminId },
    select: { id: true },
  });

  if (!admin) redirect("/admin/login");

  return (
    <main className="page-shell">
      <section className="card registration-card">
        <p className="eyebrow">Student Management</p>
        <h1>Add New Student</h1>
        <p className="muted">Enter the student's details below.</p>

        <AddStudentForm />

        <p>
          <Link href="/students">← Back to Students</Link>
        </p>
      </section>
    </main>
  );
}

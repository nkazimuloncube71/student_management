import Navbar from "../components/navbar.js";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "../../lib/prisma.js";
import { getSession } from "../../lib/session.js";

export const dynamic = "force-dynamic";

export default async function StudentsPage() {
  const session = await getSession();

  if (!session) redirect("/admin/login");

  const admin = await prisma.admin.findUnique({
    where: { id: session.adminId },
    select: { id: true },
  });

  if (!admin) redirect("/admin/login");

  const students = await prisma.students.findMany({
    orderBy: { id: "desc" },
  });

  return (
    <main className="page-shell">
      <section className="card">
        <p className="eyebrow">Student Management System</p>
        <h1>Students</h1>
        <p className="muted">
          View and manage all registered students.
        </p>

        <div className="dashboard-actions">
          <Link className="primary-link" href="/dashboard">
            Dashboard
          </Link>
          <Link className="primary-link" href="/students/add">
            + Add student
          </Link>
        </div>

        <p><strong>Total students:</strong> {students.length}</p>

        {students.length === 0 ? (
          <p className="muted">No students found. Add your first student.</p>
        ) : (
          <div className="students-table-wrapper">
            <table className="students-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>First name</th>
                  <th>Last name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Gender</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.first_name || "—"}</td>
                    <td>{student.last_name || "—"}</td>
                    <td>{student.age ?? "—"}</td>
                    <td>{student.email || "—"}</td>
                    <td>{student.gender || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

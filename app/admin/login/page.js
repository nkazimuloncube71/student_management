
import LoginForm from "./login-form.js";

export const metadata = {
  title: "Administrator Login | Student Management",
};

export default function LoginPage() {
  return (
    <main className="page-shell">
      <section className="card registration-card">
        <div className="registration-heading">
          <p className="eyebrow">Student Management</p>
          <h1>Administrator Login</h1>
          <p className="muted">
            Sign in to manage student records.
          </p>
        </div>

        <LoginForm />
      </section>
    </main>
  );
}

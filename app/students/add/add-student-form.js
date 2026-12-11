
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddStudentForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    age: "",
    email: "",
    gender: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          age: Number(form.age),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Could not add student.");
        return;
      }

      router.push("/students");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <label htmlFor="first_name">First name</label>
      <input
        id="first_name"
        name="first_name"
        value={form.first_name}
        onChange={handleChange}
        required
      />

      <label htmlFor="last_name">Last name</label>
      <input
        id="last_name"
        name="last_name"
        value={form.last_name}
        onChange={handleChange}
        required
      />

      <label htmlFor="age">Age</label>
      <input
        id="age"
        name="age"
        type="number"
        min="1"
        max="120"
        value={form.age}
        onChange={handleChange}
        required
      />

      <label htmlFor="email">Email address</label>
      <input
        id="email"
        name="email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="gender">Gender</label>
      <select
        id="gender"
        name="gender"
        value={form.gender}
        onChange={handleChange}
      >
        <option value="">Select gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>

      {error && (
        <p className="form-message error" role="alert">
          {error}
        </p>
      )}

      <button className="primary-button" type="submit" disabled={loading}>
        {loading ? "Saving..." : "Add Student"}
      </button>
    </form>
  );
}

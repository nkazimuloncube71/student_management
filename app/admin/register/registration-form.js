"use client";

import { useState } from "react";

export default function RegistrationForm() {
  const [message, setMessage] = useState(null);
  const [pending, setPending] = useState(false);
  const [registered, setRegistered] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setMessage(null);
    setPending(true);

    try {
      const response = await fetch("/api/admin/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage({ type: "error", text: result.error || "Registration failed." });
        return;
      }

      form.reset();
      setRegistered(true);
      setMessage({
        type: "success",
        text: "Administrator account created. Registration is now closed.",
      });
    } catch (error) {
      console.error("Could not submit administrator registration:", error);
      setMessage({
        type: "error",
        text: "Could not reach the server. Check your connection and try again.",
      });
    } finally {
      setPending(false);
    }
  }

  if (registered) {
    return (
      <div className="registration-closed" role="status">
        <strong>Administrator account created.</strong>
        <p className="muted">
          This first-admin registration form is now closed. The login page will
          be added as the next feature.
        </p>
        {message && <p className={`form-message ${message.type}`}>{message.text}</p>}
      </div>
    );
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <label className="field">
        Full name
        <input
          name="name"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          required
        />
      </label>
      <label className="field">
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
      </label>
      <label className="field">
        Password
        <input
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={72}
          required
        />
      </label>
      <label className="field">
        Confirm password
        <input
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={72}
          required
        />
      </label>
      <p className="form-note">
        Use at least 12 characters. Passwords are hashed before they are stored.
      </p>
      {message && (
        <p className={`form-message ${message.type}`} role="alert">
          {message.text}
        </p>
      )}
      <button className="submit-button" type="submit" disabled={pending}>
        {pending ? "Creating account..." : "Create administrator"}
      </button>
    </form>
  );
}

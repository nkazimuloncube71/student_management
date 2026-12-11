
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setLoading(false);
      alert("Could not log out. Please try again.");
    }
  }

  const links = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Students", href: "/students" },
    { name: "Add Student", href: "/students/add" },
  ];

  return (
    <nav className="navbar">
      <Link href="/dashboard" className="navbar-brand">
        Student Management
      </Link>

      <div className="navbar-links">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={
              pathname === link.href
                ? "navbar-link active"
                : "navbar-link"
            }
          >
            {link.name}
          </Link>
        ))}

        <button
          className="logout-button"
          onClick={handleLogout}
          disabled={loading}
        >
          {loading ? "Logging out..." : "Logout"}
        </button>
      </div>
    </nav>
  );
}


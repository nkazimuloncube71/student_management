
import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma.js";
import { getSession } from "../../../lib/session.js";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { error: "Please log in first." },
        { status: 401 }
      );
    }

    const admin = await prisma.admin.findUnique({
      where: { id: session.adminId },
      select: { id: true },
    });

    if (!admin) {
      return NextResponse.json(
        { error: "Administrator account not found." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const first_name =
      typeof body.first_name === "string" ? body.first_name.trim() : "";
    const last_name =
      typeof body.last_name === "string" ? body.last_name.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const age = Number(body.age);
    const gender =
      typeof body.gender === "string" ? body.gender.trim() : "";

    if (!first_name || !last_name || !email) {
      return NextResponse.json(
        { error: "First name, last name and email are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
      return NextResponse.json(
        { error: "Enter a valid age." },
        { status: 400 }
      );
    }

    const student = await prisma.students.create({
      data: { first_name, last_name, email, age, gender },
    });

    return NextResponse.json({ student }, { status: 201 });
  } catch (error) {
    console.error("Student creation failed:", error);

    return NextResponse.json(
      { error: "Could not add the student." },
      { status: 500 }
    );
  }
}

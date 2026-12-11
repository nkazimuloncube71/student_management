
import { NextResponse } from "next/server";
import { deleteSession } from "../../../../lib/session.js";

export async function POST() {
  await deleteSession();

  return NextResponse.json({
    message: "Logged out successfully.",
  });
}

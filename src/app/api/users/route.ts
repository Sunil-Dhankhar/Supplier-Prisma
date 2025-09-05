import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const rows = await query<{ id: number; name: string }>(
      "SELECT id, username, email, role FROM users"
    );
    return NextResponse.json(rows);
  } catch (err: any) {
    console.error("DB error:", err);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

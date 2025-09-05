// app/api/roles/route.ts
import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
try {
    const rows = await query(
      `SELECT * FROM roles`
    );

    return NextResponse.json(rows);
  } catch (err: any) {
    console.error("DB error:", err.message, err.stack);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, username, password, role } = body;

    if (!email || !username || !password || !role) {
      return NextResponse.json(
        { error: "All fields (email, username, password, role) are required" },
        { status: 400 }
      );
    }

    // Hash the password using MD5
    const hashedPassword = crypto
      .createHash("md5")
      .update(password)
      .digest("hex");

    // Insert into database
    const result = await query(
      "INSERT INTO users (email, username, password, role) VALUES (?, ?, ?, ?)",
      [email, username, hashedPassword, role]
    );

    return NextResponse.json({
      message: "User added successfully!",
      insertId: (result as any).insertId,
    });
  } catch (err: any) {
    console.error("DB error:", err.message, err.stack);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const { username, email, password } = await req.json();

    // Use whichever is provided: username or email
    const identifier = username || email;

    if (!identifier || !password) {
      return NextResponse.json(
        { error: "Username/email and password are required" },
        { status: 400 }
      );
    }

    // Fetch user where username OR email matches
    const rows = await query(
      "SELECT id, username, email, password FROM users WHERE username = ? OR email = ? LIMIT 1",
      [identifier, identifier]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const user = rows[0];

    // Hash the incoming password with MD5
    const hashedPassword = crypto
      .createHash("md5")
      .update(password)
      .digest("hex");

    // Compare with stored hash
    if (hashedPassword !== user.password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Set a secure cookie
    const res = NextResponse.json({
      success: true,
      user: { id: user.id, username: user.username, email: user.email },
    });

    res.cookies.set({
      name: "auth",
      value: "true", // Replace with JWT/session token in production
      path: "/",
      httpOnly: true,
      sameSite: "strict",
    });

    return res;
  } catch (err: any) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

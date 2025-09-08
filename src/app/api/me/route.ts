import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma';

export async function GET(req: Request) {
  try {
    // Read your auth cookie (replace "auth" with your cookie name)
    const cookie = req.headers.get("cookie") || "";
    const authCookie = cookie
      .split("; ")
      .find((c) => c.startsWith("auth="));

    if (!authCookie) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    // Extract the cookie value if needed (depends on how you store user info)
    // Example: if you store user id in cookie
    const userId = authCookie.split("=")[1]; 

    // Fetch user with role
   
const rows = await prisma.$queryRaw< { id: number; username: string; email: string | null; role: string }[]>
(` SELECT u.id, u.username, u.email, r.role FROM users u JOIN roles r ON u.role = r.id WHERE u.id = ${userId} LIMIT 1` as unknown as TemplateStringsArray);

let user = rows[0] || null;


    if (rows.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

     user = rows[0];

    return NextResponse.json({ user });
  } catch (err) {
    console.error("Error fetching user:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

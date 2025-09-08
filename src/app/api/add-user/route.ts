import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma"; 

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log(body);
    const { email, username, password, role } = body;
    const roleId = parseInt(role, 10);

    if (!email || !username || !password || isNaN(roleId)) {
      return NextResponse.json(
        { error: "All fields (email, username, password, role) are required" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.users.create({
      data: {
        email,
        username,
        password: hashedPassword,
        role: roleId ,
      },
    });

    return NextResponse.json({
      message: "User added successfully!",
      insertId: user.id,
    });
  } catch (err: any) {
    console.error("DB error:", err.message);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

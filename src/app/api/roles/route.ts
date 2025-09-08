import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma"; 

export async function GET() {
  try {
    const roles = await prisma.roles.findMany();
    return NextResponse.json(roles);
  } catch (err: any) {
    console.error("DB error:", err.message);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

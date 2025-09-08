import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Allowed enum values for attendance status
const validStatuses = ["PRESENT", "ABSENT"];

export async function GET() {
  try {
    const rows = await prisma.attendance.findMany({
      orderBy: { created_at: "desc" },
      include: {
        users: {
          select: {
            username: true,
          },
        },
      },
    });

    const result = rows.map((record) => ({
      ...record,
      username: record.users?.username,
    }));

    return NextResponse.json(result);
  } catch (err: any) {
    console.error("DB error:", err.message, err.stack);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { userId, status, extra, less } = body;

    if (!userId || !status) {
      return NextResponse.json(
        { error: "userId and status are required" },
        { status: 400 }
      );
    }

    const parsedUserId = parseInt(userId);

    if (isNaN(parsedUserId)) {
      return NextResponse.json(
        { error: "Invalid userId" },
        { status: 400 }
      );
    }

    const normalizedStatus = status.toUpperCase();

    const result = await prisma.attendance.create({
      data: {
        userid: parsedUserId,
        status: normalizedStatus as any, // as you already had it
        extra: extra !== undefined && extra !== null ? parseFloat(extra) : null, // ✅ float conversion
        less: less !== undefined && less !== null ? parseFloat(less) : null,     // ✅ float conversion
      },
    });

    return NextResponse.json({
      message: "Attendance saved",
      insertId: result.id,
    });

  } catch (err: any) {
    console.error("DB error:", err.message);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}


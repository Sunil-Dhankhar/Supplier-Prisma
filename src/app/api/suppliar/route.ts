// import { NextResponse } from "next/server";
// import { query } from "@/lib/db";

// export async function GET() {
//   try {
//     const rows = await query(
//       "SELECT attendance.*, users.username FROM attendance JOIN users ON attendance.userid = users.id"
//     );
//     return NextResponse.json(rows);
//   } catch (err: any) {
//     console.error("DB error:", err.message, err.stack);
//     return NextResponse.json({ error: err.message }, { status: 500 });
//   }
// }

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const { userId, status, extra, less } = body;

//     if (!extra || !less) {
//       return NextResponse.json(
//         { error: "userId and status are required" },
//         { status: 400 }
//       );
//     }

//     const result = await query(
//       "INSERT INTO attendance (userid, status, extra, less) VALUES (?, ?, ?, ?)",
//       [userId, status, extra || null, less || null]
//     );

//     return NextResponse.json({
//       message: "Attendance saved",
//       insertId: (result as any).insertId,
//     });
//   } catch (err: any) {
//     console.error("DB error:", err);
//     return NextResponse.json({ error: "Database error" }, { status: 500 });
//   }
// }

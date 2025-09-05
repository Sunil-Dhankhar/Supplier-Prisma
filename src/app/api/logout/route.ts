// src/app/api/logout/route.ts
import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ success: true });

  res.cookies.delete({
    name: "auth",   // cookie name
    path: "/",      // must match login cookie
  });

  return res;
}

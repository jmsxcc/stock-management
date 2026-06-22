import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import db from "@/src/db";
import { users } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export async function GET() {
  const cookiesStore = await cookies();
  const token = cookiesStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({ role: "guest" });
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;

  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, decoded.userId))
    .limit(1);

  return NextResponse.json({
    role: user[0]?.role || "user",
  });
}

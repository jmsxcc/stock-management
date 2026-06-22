import bcrypt from "bcrypt";
import db from "@/src/db/index";
import { users } from "@/src/db/schema";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const hashedPassword = await bcrypt.hash(body.password, 10);

  await db.insert(users).values({
    buyerId: body.buyerId,
    username: body.username,
    password: hashedPassword,
  });

  return NextResponse.json({
    success: true,
  });
}

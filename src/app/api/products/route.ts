import db from "@/src/db/index";
import { products, users } from "@/src/db/schema";
import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function GET() {
  try {
    const reqCookies = await cookies();
    const token = reqCookies.get("token")?.value;

    if (!token) {
      return NextResponse.json([], { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.id, decoded.userId))
      .limit(1);

    const user = userResult[0];

    if (!user) {
      return NextResponse.json([], { status: 401 });
    }

    if (user.role === "admin") {
      const data = await db.select().from(products).orderBy(desc(products.id));

      return NextResponse.json(data);
    }

    const data = await db
      .select()
      .from(products)
      .where(eq(products.buyerId, user.buyerId))
      .orderBy(desc(products.id));

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const reqCookies = await cookies();
    const token = reqCookies.get("token")?.value;
    const decoded = jwt.verify(token!, process.env.JWT_SECRET!) as any;

    const userResult = await db
      .select()
      .from(users)
      .where(eq(users.id, decoded.userId))
      .limit(1);

    const user = userResult[0];

    const lastProduct = await db
      .select()
      .from(products)
      .orderBy(desc(products.id))
      .limit(1);

    let nextNumber = 1;

    if (lastProduct.length > 0) {
      const lastCode = lastProduct[0].code;
      const lastNumber = parseInt(lastCode.replace("P", "")) || 0;
      nextNumber = lastNumber + 1;
    }

    const newCode = "P" + String(nextNumber).padStart(6, "0");

    const result = await db
      .insert(products)
      .values({
        code: newCode,
        name: body.name,
        price: body.price,
        stock: body.stock,
        buyerId: user.buyerId,
      })
      .returning();

    return NextResponse.json(result[0]);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to create product" },
      { status: 500 },
    );
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const result = await db
      .update(products)
      .set({
        name: body.name,
        price: body.price,
        stock: body.stock,
      })
      .where(eq(products.id, body.id))
      .returning();

    return NextResponse.json(result[0]);
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to update product" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const body = await req.json();

    await db.delete(products).where(eq(products.id, body.id));

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to delete product" },
      { status: 500 },
    );
  }
}

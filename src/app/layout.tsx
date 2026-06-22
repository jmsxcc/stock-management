import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { cookies } from "next/headers";
import "./globals.css";
import jwt from "jsonwebtoken";
import db from "@/src/db/index";
import { users } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import LogoutButton from "./components/logoutButtin";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Stock Management",
  description: "Inventory Management System",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = (await cookies()).get("token")?.value;

  let username = "";

  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
        userId: number;
      };

      const result = await db
        .select()
        .from(users)
        .where(eq(users.id, decoded.userId))
        .limit(1);

      username = result[0]?.username ?? "";
    } catch {
      username = "";
    }
  }

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-gray-50">
        <header className="h-16 border-b bg-white shadow-sm">
          <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between text-gray-600 font-bold">
            <div>Stock Management</div>

            <div className="flex gap-4 text-gray-500">
              {!token ? (
                <>
                  <Link
                    href="/login"
                    className="bg-blue-600 text-white py-2 px-4 rounded-lg cursor-pointer"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-gray-100 text-black py-2 px-4 rounded-lg cursor-pointer"
                  >
                    Sign up
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  <span className="text-gray-500">Welcome, {username}</span>
                  <LogoutButton />
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 flex justify-center p-6">{children}</main>

        <footer className="border-t bg-white">
          <div className="max-w-7xl mx-auto px-6 py-4 text-center text-sm text-gray-500">
            © 2026 Stock Management System
          </div>
        </footer>
      </body>
    </html>
  );
}

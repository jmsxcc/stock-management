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
import ThemeToggle from "./components/ThemeToggle";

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
      <body
        className="
          min-h-screen
          flex flex-col
          bg-gray-100 dark:bg-gray-950
          text-gray-800 dark:text-gray-100
          transition-colors duration-200
        "
      >
        <header
          className="
            h-16
            border-b border-gray-200 dark:border-gray-800
            bg-white dark:bg-gray-900
            shadow-sm
          "
        >
          <div
            className="
              max-w-7xl
              mx-auto
              h-full
              px-4 sm:px-6
              flex items-center justify-between
            "
          >
            <div className="font-bold text-lg sm:text-xl text-gray-800 dark:text-gray-100">
              Stock Management
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />

              {!token ? (
                <>
                  <Link
                    href="/login"
                    className="
                      bg-blue-600 hover:bg-blue-700
                      text-white
                      py-2 px-3 sm:px-4
                      rounded-lg
                      cursor-pointer
                      transition
                    "
                  >
                    Login
                  </Link>

                  <Link
                    href="/signup"
                    className="
                      bg-gray-200 hover:bg-gray-300
                      dark:bg-gray-800 dark:hover:bg-gray-700
                      text-gray-800 dark:text-gray-100
                      py-2 px-3 sm:px-4
                      rounded-lg
                      cursor-pointer
                      transition
                    "
                  >
                    Sign up
                  </Link>
                </>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="hidden sm:block text-gray-500 dark:text-gray-300">
                    Welcome, {username}
                  </span>

                  <LogoutButton />
                </div>
              )}
            </div>
          </div>
        </header>

        <main
          className="
            flex-1
            w-full
            px-3 sm:px-6
            py-5 sm:py-8
          "
        >
          {children}
        </main>

        <footer
          className="
            border-t border-gray-200 dark:border-gray-800
            bg-white dark:bg-gray-900
          "
        >
          <div
            className="
              max-w-7xl
              mx-auto
              px-4 sm:px-6
              py-4
              text-center
              text-xs sm:text-sm
              text-gray-500 dark:text-gray-400
            "
          >
            © 2026 Stock Management System
          </div>
        </footer>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yueting Lu",
  description: "Front-end engineer with a designer's eye",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-900 antialiased">
        <header className="mx-auto flex max-w-4xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-lg font-semibold tracking-tight">Yueting Lu</Link>
          <nav className="flex gap-6 text-sm">
            <Link href="/projects" className="hover:underline">Projects</Link>
            <Link href="/about" className="hover:underline">About</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl px-6 pb-16">{children}</main>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yueting Lu — Portfolio",
  description: "Creative technologist and AI product builder",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

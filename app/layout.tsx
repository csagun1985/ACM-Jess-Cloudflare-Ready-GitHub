import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ACM Healthcare – Jessica Dermody",
  description:
    "Mental Health and Allied Health recruitment across Australia with Jessica Dermody from ACM Recruitment.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hussaini Kameti",
  description: "Hussaini Kameti Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

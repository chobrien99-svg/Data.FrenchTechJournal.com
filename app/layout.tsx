import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "French Tech Journal - Data Projects",
  description: "Explore our comprehensive collection of data projects and insights",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

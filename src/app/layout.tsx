import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UoL GPA Calculator",
  description:
    "GPA and CGPA calculator for University of Lahore students based on the official grading policy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-neutral-50 text-neutral-900">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BWCR",
  description: "منصة BWCR للخدمات الفورية والعمالة والأعمال",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
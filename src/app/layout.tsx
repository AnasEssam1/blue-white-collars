import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BWCR | طريقك للشغل والخدمة",
  description: "شغل وخدمات أقرب ليك — اختار اللي يناسبك وهنمشي معاك خطوة بخطوة.",
};

export const viewport: Viewport = {
  themeColor: "#112a46",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
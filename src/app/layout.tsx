import type { Metadata } from "next";
import { ThemeProvider } from "../../src/context/ThemeContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "BWCR",
  description: "منصة BWCR للخدمات الفورية والعمالة والأعمال",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import { RoleProvider } from "@/contexts/RoleContext";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مختبر الأداء | وزارة التعليم",
  description: "منصة تطوير المعلمين والأداء المهني للتعليم العام K-12",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} h-full`}>
      <body className="min-h-full font-[family-name:var(--font-tajawal)]">
        <RoleProvider>{children}</RoleProvider>
      </body>
    </html>
  );
}

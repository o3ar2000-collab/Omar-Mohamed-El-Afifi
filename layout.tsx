import type { Metadata } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", weight: ["600", "700", "800"] });
const tajawal = Tajawal({ subsets: ["arabic", "latin"], variable: "--font-tajawal", weight: ["400", "500", "700"] });

export const metadata: Metadata = {
  title: "Chemistry Academy | افهم الكيمياء.. اصنع تفوقك",
  description: "منصتك المتكاملة لتعلم الكيمياء للثانوية العامة والثانوية الأزهرية."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl">
    <body className={`${cairo.variable} ${tajawal.variable} font-tajawal`}>{children}</body>
  </html>;
}

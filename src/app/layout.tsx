import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import { LangProvider } from "@/context/LangContext";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "PH Working | Back-office Management",
  description: "จัดการหลังบ้านของบริษัท ทำฟอร์ม พรีเมียมระดับเอเจนซี่",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${prompt.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden">
        <LangProvider>
          {children}
        </LangProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Outfit, Playfair_Display, Mr_Dafoe } from "next/font/google";
import "./globals.css";

// 1. Sans-Serif (Modern, Clean)
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

// 2. Serif (Editorial, Elegant)
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

// 3. Script (Handwritten Signature)
const mrDafoe = Mr_Dafoe({
  weight: "400",
  variable: "--font-mr-dafoe",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AFFAN | Happy Birthday",
  description: "Birthday Gift",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${playfair.variable} ${mrDafoe.variable} antialiased bg-[#f8f5f2] text-rose-950 selection:bg-rose-900 selection:text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
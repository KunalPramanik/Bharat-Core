import type { Metadata } from "next";
import { Outfit, Rajdhani } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BharatCore | The Digital Pulse",
  description: "Next-Gen Operating System for Digital India.",
};

import { IndraCommand } from "@/components/IndraCommand";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${rajdhani.variable} antialiased bg-[#050511] text-slate-100 overflow-x-hidden`}
      >
        {children}
        <IndraCommand />
      </body>
    </html>
  );
}

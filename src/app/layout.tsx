import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google"; // proper imports
import "./globals.css";

import Header from "@/components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chance4Change | Adopt, Foster, Love",
  description: "A platform dedicated to connecting pets with loving homes through adoption and fostering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased bg-slate-50 text-slate-900`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Fraunces, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

// Recoleta / Fraunces Editorial Display Serif Font for Headings
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

// DM Sans Contemporary Clean Body Font
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  display: "swap",
});

// Technical specs / prices
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AWI COFFEE — A Legacy Brewed Since 1945",
  description:
    "Eighty years of North Sumatran roasting lineage. Handcrafted single origins, Mathura Blend, and Warung Kopi classics roasted on German PROBAT drums with honest prices and Halal certification.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${mono.variable}`}>
      <body className="bg-[#F5EBD7] text-[#0D4D31] antialiased min-h-screen selection:bg-[#0D4D31] selection:text-[#F5EBD7]">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}

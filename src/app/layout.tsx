import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BreedSmart — Ternak Cerdas, Untung Maksimal",
  description:
    "Platform manajemen peternakan cerdas berbasis AI. Kelola farm, inventori, pembelian, penjualan, produksi, dan keuangan dalam satu dashboard.",
  keywords: [
    "peternakan",
    "manajemen farm",
    "breeding",
    "ERP peternakan",
    "AI peternakan",
    "profit batch",
  ],
  openGraph: {
    title: "BreedSmart — Smart Breeding, Maximum Profit",
    description:
      "AI-powered breeding management platform. Manage farms, inventory, purchasing, sales, production, and finance in one dashboard.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Raahi Zeera — Taste The Refreshing Tradition",
    template: "%s | Raahi Zeera",
  },
  description: "Premium Jeera-Based Carbonated Soft Drink. Authentic taste, premium quality. India's #1 Zeera beverage brand.",
  keywords: ["zeera drink", "jeera soda", "raahi zeera", "premium beverage", "Indian drink"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Raahi Zeera",
    title: "Raahi Zeera — Taste The Refreshing Tradition",
    description: "Premium Jeera-Based Carbonated Soft Drink",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: "'Nunito', system-ui, sans-serif" }} className="antialiased bg-white">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

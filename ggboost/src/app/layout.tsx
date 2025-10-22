import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CoachWidget from "@/components/CoachWidget";

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const displayFont = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "GGBoost — Ton copilote IA de progression gamer",
  description:
    "GGBoost analyse ton gameplay, génère des conseils IA et crée des clips highlights automatiquement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} antialiased bg-background text-foreground`}>
        {/* Neon radial background */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.20),transparent_60%)] blur-3xl" />
          <div className="absolute bottom-[-200px] left-20 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,0,122,0.15),transparent_60%)] blur-3xl" />
        </div>
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <CoachWidget />
        </div>
      </body>
    </html>
  );
}

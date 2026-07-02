import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/effects/SmoothScroll";
import EngineeringGrid from "@/components/effects/EngineeringGrid";
import PixelClusters from "@/components/effects/PixelClusters";
import PixelHoverEngine from "@/components/effects/PixelHoverEngine";
import CursorGlow from "@/components/effects/CursorGlow";
import NoiseOverlay from "@/components/effects/NoiseOverlay";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishwas Namdeo — Fullstack GenAI / ML Engineer",
  description:
    "Cinematic portfolio of Vishwas Namdeo — building AI-powered systems, semantic intelligence platforms, automation ecosystems and immersive digital experiences.",
  metadataBase: new URL("https://vishwasnamdeo.dev"),
  openGraph: {
    title: "Vishwas Namdeo — Fullstack GenAI / ML Engineer",
    description:
      "AI systems · semantic search · automation · civic-tech · immersive frontend.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${space.variable}`}>
      <body className="bg-canvas relative">
        <SmoothScroll />
        <EngineeringGrid />
        <PixelClusters />
        <PixelHoverEngine />
        <CursorGlow />
        <NoiseOverlay />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}

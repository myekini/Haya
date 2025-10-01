import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HAYÁ - Where Strength Meets Style",
  description:
    "Precision-crafted essentials for the multi-dimensional woman. The founding collection arrives Autumn 2025.",
  keywords: "fashion, luxury, women's clothing, sustainable fashion, premium clothing",
  openGraph: {
    title: "HAYÁ - Where Strength Meets Style",
    description: "Precision-crafted essentials for the multi-dimensional woman.",
    images: ['/founder-portrait.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfairDisplay.variable} antialiased bg-background text-foreground transition-colors duration-300`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}

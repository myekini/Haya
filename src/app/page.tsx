import { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import BrandManifesto from "@/components/BrandManifesto";
import FounderNote from "@/components/FounderNote";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "HAYÁ - Redefine Your Style | Luxury Fashion Collection",
  description: "Discover HAYÁ's exclusive collection of luxury fashion inspired by iconic celebrities and leading brands. Crafted for the discerning individual.",
  keywords: "HAYÁ, luxury fashion, premium clothing, designer collection, sustainable fashion",
  openGraph: {
    title: "HAYÁ - Redefine Your Style | Luxury Fashion Collection",
    description: "Discover HAYÁ's exclusive collection of luxury fashion inspired by iconic celebrities and leading brands.",
    url: "https://haya-fashion.com",
    siteName: "HAYÁ",
    images: [
      {
        url: "/founder-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "HAYÁ Fashion Collection",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HAYÁ - Redefine Your Style | Luxury Fashion Collection",
    description: "Discover HAYÁ's exclusive collection of luxury fashion inspired by iconic celebrities and leading brands.",
    images: ["/founder-portrait.jpg"],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <BrandManifesto />
      <FounderNote />
      <Footer />
    </main>
  );
}

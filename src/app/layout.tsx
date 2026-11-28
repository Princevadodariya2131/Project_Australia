import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MotionProvider } from "@/components/providers/motion-provider";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "AURELIA | Luxury Resort & Retreat",
    template: "%s | AURELIA",
  },
  description: siteConfig.description,
  keywords: [
    "luxury resort",
    "boutique hotel",
    "Alibaug resort",
    "luxury villas India",
    "wellness retreat",
    "private pool villa",
  ],
  authors: [{ name: "AURELIA" }],
  creator: "AURELIA",
  category: "travel",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.fullName,
    title: "AURELIA — Where Nature Meets Timeless Luxury",
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1392,
        height: 752,
        alt: "AURELIA's infinity pool at golden hour",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AURELIA — Where Nature Meets Timeless Luxury",
    description: siteConfig.description,
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#173d32",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="min-h-screen bg-ivory font-sans text-charcoal antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}

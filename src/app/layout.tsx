import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { BookingProvider } from "@/context/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRAND_CONFIG } from "@/config/branding";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `AURA | Luxury Makeup Artistry by ${BRAND_CONFIG.artistName}`,
  description: `Bespoke bridal, editorial, event glam, and SFX makeup by certified artist ${BRAND_CONFIG.artistName}. Elevating natural beauty with high-end, clean beauty protocols and editorial excellence.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal font-sans selection:bg-rosegold/30">
        <BookingProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}


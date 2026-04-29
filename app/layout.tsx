import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ENERJİ BAKKALIM - GÜNEŞTEN ELEKTRİĞE",
  description: "Güneş enerjisi sistemleri, güneş panelleri, invertörler, aküler ve çok daha fazlası Enerji Bakkalım'da. Güvenilir ve teknolojik çözümler.",
};

import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <FavoritesProvider>
          <CartProvider>
            <Navbar />
            <main className="flex-1 flex flex-col">
              {children}
            </main>
            <Footer />
            <WhatsAppButton phoneNumber="905372753469" />
          </CartProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}

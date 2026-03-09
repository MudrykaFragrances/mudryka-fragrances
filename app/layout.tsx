import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartProvider from "./components/CartProvider";

export const metadata: Metadata = {
  title: "Mudryka Fragrances | Luxury Perfumes",
  description: "Discover the art of luxury fragrance. Handcrafted perfumes with rare ingredients from around the world. Timeless scents for the discerning individual.",
  keywords: "luxury perfume, fragrances, niche perfume, handcrafted, Mudryka",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}

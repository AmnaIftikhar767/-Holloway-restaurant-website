import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE.fullName} — Steaks, Burgers & Smokehouse BBQ`,
  description: `${SITE.tagline}. Order online for pickup or delivery, or reserve your table.`,
};

export const viewport: Viewport = {
  themeColor: "#15100D",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Suspense fallback={null}>
          <SmoothScroll />
        </Suspense>
        <CartProvider>
          <Suspense fallback={null}>
            <Navbar />
          </Suspense>
          <main className="min-h-screen">{children}</main>
          <Suspense fallback={null}>
            <Footer />
            <CartDrawer />
          </Suspense>
        </CartProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Staygreen | Transforming Gambian Agriculture",
  description: "Building an agricultural empire to transform The Gambia into a premier global food export hub.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="smooth-scroll">
      <body className={`${inter.variable} ${playfair.variable} antialiased selection:bg-staygreen-accent selection:text-white`}>
        <Loader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

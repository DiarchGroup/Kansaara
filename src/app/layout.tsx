import type { Metadata } from "next";
import { Playfair_Display, Inter, Montserrat, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import ScrollReveal from "@/components/ScrollReveal";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kansaara | Handcrafted Metalware - Brass, Copper & Kansa",
  description: "Kansaara offers premium, handcrafted brass, copper, and bronze kitchenware, dinnerware, and home decor, preserving India's UNESCO-recognized Thathera metalcraft legacy.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${montserrat.variable} ${jetbrains.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsappFloat />
        <ScrollReveal />
      </body>
    </html>
  );
}

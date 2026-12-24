import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pratham Prathna Furniture | Original Sagwan Wood Furniture",
  description:
    "Premium solid wood furniture and custom craftsmanship from original Sagwan wood, with a 50-year guarantee.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <SiteFooter whatsappNumber={whatsappNumber} />
      </body>
    </html>
  );
}

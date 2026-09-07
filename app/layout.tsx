import type { Metadata } from "next";
import { Archivo, Space_Mono } from "next/font/google";
import "./globals.css";
import Grain from "@/components/Grain";
import Cursor from "@/components/Cursor";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import MenuOverlay from "@/components/MenuOverlay";
import SiteEffects from "@/components/SiteEffects";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "9tivity — Engineering Tomorrow's Solutions",
  description:
    "Sri Lanka's forward-thinking software engineering studio — POS systems, ERP, web, mobile, academic IT courses, and IT consultation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Grain />
        <Cursor />
        <Loader />
        <Nav />
        <MenuOverlay />
        {children}
        <SiteEffects />
      </body>
    </html>
  );
}

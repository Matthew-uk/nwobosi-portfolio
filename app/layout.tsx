import type { Metadata } from "next";
import {
  Bebas_Neue,
  Lexend,
  Geist,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Cursor from "@/components/ui/Cursor";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nwobosi.dev"),
  title: "Nwobosi Godson — Software Developer",
  description:
    "Software developer based in Atlanta, USA, with 5+ years shipping mobile, web, and real-time products end-to-end. Remote-first and available worldwide.",
  openGraph: {
    title: "Nwobosi Godson — Software Developer",
    description:
      "Software developer based in Atlanta shipping mobile and web products for clients worldwide. Currently building Roomly.",
    type: "website",
    siteName: "Nwobosi Godson",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nwobosi Godson — Software Developer",
    description:
      "Software developer based in Atlanta shipping mobile and web products for clients worldwide. Currently building Roomly.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${lexend.variable} ${geist.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className={lexend.className}>
        <Cursor />
        {children}
      </body>
    </html>
  );
}

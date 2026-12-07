import type { Metadata } from "next";
import { Archivo, Heebo, Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const heebo = Heebo({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["600"],
});

export const metadata: Metadata = {
  title: {
    default: "Caleb University Distance Learning Centre (CUDLC)",
    template: "%s – CUDLC",
  },
  description:
    "Caleb University Distance Learning Centre (CUDLC) is dedicated to the provision of world-class online education that integrates academic rigour, advanced learning technologies, and industry-relevant instruction.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${heebo.variable} ${inter.variable} ${archivo.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

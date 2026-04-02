import type { Metadata } from "next";
import localFont from "next/font/local";

import "./globals.css";

const headingFont = localFont({
  src: "./fonts/Georgia.ttf",
  variable: "--font-heading",
  display: "swap"
});

const bodyFont = localFont({
  src: "./fonts/SFNS.ttf",
  variable: "--font-body",
  display: "swap"
});

const scriptFont = localFont({
  src: "./fonts/Zapfino.ttf",
  variable: "--font-script",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://residencia.pl"),
  title: "Residencia",
  description: "Business immigration and residence support in Poland."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${headingFont.variable} ${bodyFont.variable} ${scriptFont.variable}`}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Position Size Calculator",
  description: "Calculate the optimal position size for your trades based on portfolio value, risk tolerance, entry price, and stop-loss level. Manage risk and determine how many shares to trade.",
  keywords: ["position size", "calculator", "trading", "risk management", "stop loss", "portfolio", "shares"],
  authors: [{ name: "Mohamed Abdelkarim" }],
  creator: "Mohamed Abdelkarim",
  openGraph: {
    title: "Position Size Calculator",
    description: "Calculate the optimal position size for your trades. Manage risk and determine how many shares to trade.",
    url: "https://position-size-calculator-psi.vercel.app/",
    siteName: "Position Size Calculator",
    images: [
      {
        url: "https://position-size-calculator-psi.vercel.app/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "Position Size Calculator",
        type: "image/svg+xml",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Position Size Calculator",
    description: "Calculate the optimal position size for your trades. Manage risk and determine how many shares to trade.",
    images: ["https://position-size-calculator-psi.vercel.app/opengraph-image.svg"],
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-icon.svg", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}

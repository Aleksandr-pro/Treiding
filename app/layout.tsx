import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Quantum Market Engine — Quantitative Research Terminal",
    template: "%s — Quantum Market Engine",
  },
  description:
    "An independent quantitative research prototype for historical market data, technical indicators, historical analogues, and reproducible bootstrap scenario analysis. Research only; no trade execution or financial advice.",
  keywords: [
    "quantitative market research",
    "historical market analysis",
    "block bootstrap simulation",
    "market data terminal",
  ],
  openGraph: {
    title: "Quantum Market Engine — Quantitative Research Terminal",
    description:
      "Explore historical market data and model-based scenario distributions. Research only; no trade execution or financial advice.",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

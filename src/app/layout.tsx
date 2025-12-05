import type { Metadata } from "next";

import "./globals.css";

import { Footer, NavBar } from "@/components/custom";

export const metadata: Metadata = {
  title: "ProJournX | India's #1 Automated Trading Journal",
  description:
    "ProJournX is India's only #1 automated trading journal. Automate trade syncing, track performance, backtest strategies, review trades, and join a strong community of active traders. Turn market moves into money-making insights with automation.",
  keywords: [
    "trading journal India",
    "automated trading journal",
    "trade analytics",
    "backtesting platform",
    "forex trading journal",
    "stock trading journal",
    "crypto trading journal",
    "performance tracking for traders",
    "trading community India",
    "ProJournX"
  ],
  authors: [{ name: "ProJournX Team", url: "https://projournx.com" }],
  openGraph: {
    title: "ProJournX | India's #1 Automated Trading Journal",
    description:
      "Automated trade journaling, backtesting, analytics, and performance tracking for traders. Join India's fastest growing trading community.",
    url: "https://projournx.com",
    siteName: "ProJournX",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://projournx.com/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "ProJournX - Automated Trading Journal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ProJournX | India's #1 Automated Trading Journal",
    description:
      "Turn market moves into money-making insights with automation! Trade journaling, backtesting, analytics, and community — all in one platform.",
    creator: "@projournx", // replace with actual Twitter handle if you have one
    images: ["https://projournx.com/images/og-image.png"],
  },
  category: "Finance",
  alternates: {
    canonical: "https://projournx.com",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`antialiased bg-white dark:bg-black`}
      >
        <div className="p-4 sticky top-0 z-50">
          <NavBar />
        </div>
        {children}
        <Footer />
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyCallBar } from "@/components/MobileStickyCallBar";
import { SITE_CONFIG } from "@/lib/site-config";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: "Mold Removal Thornton, CO",
  description:
    "Fast, certified mold removal in Thornton, CO. Phone-only 24/7 dispatch for black mold, basement, attic, crawl space, and water damage remediation across Adams County.",
  verification: {
    google: "B5SBFd6nUaKO3wZRpqFfqiXpC3omyjixtlb48ESNK0Q",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.domain,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased selection:bg-sky-200 selection:text-slate-950">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyCallBar />
      </body>
    </html>
  );
}

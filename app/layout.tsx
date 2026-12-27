// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Roboto_Slab } from "next/font/google";
import Script from "next/script";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WebMcpTools from "@/components/WebMcpTools";
import CalculatorAnalytics from "@/components/CalculatorAnalytics";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-roboto-slab",
});

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.origin;
      }
    } catch {}
  }
  return "https://calculatorinch.com";
}

const SITE_URL = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Calculator Inch | Free Construction & Material Calculators",
    template: "%s | Calculator Inch",
  },
  description:
    "Free online calculators for concrete, brick and block masonry, tiles, flooring, and paint projects.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Calculator Inch",
    locale: "en_US",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#d65f4d",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Calculator Inch",
  alternateName: "CalculatorInch",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Free online construction and DIY material calculators for concrete, brick and block masonry, tiles, flooring, and paint.",
  email: "contact@calculatorinch.com",
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "contact@calculatorinch.com",
      url: `${SITE_URL}/contact`,
      availableLanguage: ["English"],
    },
  ],
  sameAs: [
    "https://www.crunchbase.com/organization/calculator-inch",
    "https://www.pinterest.com/calculatorinch/",
    "https://medium.com/@calculatorinch",
    "https://dev.to/calculatorinch",
    "https://alternativeto.net/software/calculator-inch/",
    "https://www.saashub.com/calculator-inch",
    "https://www.reddit.com/user/CalculatorInch/",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={robotoSlab.variable}>
      <body
        className={`${robotoSlab.className} flex min-h-screen flex-col bg-white text-slate-900 antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WebMcpTools />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-KXXCXQL4W3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-KXXCXQL4W3');
          `}
        </Script>
              <CalculatorAnalytics />
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTopButton from "@/components/layout/ScrollToTopButton";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import PageLoader from "@/components/layout/PageLoader";
import CustomCursor from "@/components/layout/CustomCursor";
import DisableRightClick from "@/components/layout/DisableRightClick";
import SkipLink from "@/components/layout/SkipLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema } from "@/lib/schema/builders";
import { SITE } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const description =
  "Arth Fitness is a Delhi-based manufacturer of dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells, serving gyms, dealers and exporters across India. Manufacturing since 1984.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: "Fitness Equipment Manufacturer in India | Arth Fitness",
    template: "%s | Arth Fitness",
  },
  description,
  applicationName: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    url: SITE.domain,
    title: "Fitness Equipment Manufacturer in India | Arth Fitness",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Fitness Equipment Manufacturer in India | Arth Fitness",
    description,
  },
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/images/logo/favicon.jpeg", type: "image/jpeg" }],
    shortcut: [{ url: "/images/logo/favicon.jpeg", type: "image/jpeg" }],
    apple: [{ url: "/images/logo/favicon.jpeg", type: "image/jpeg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${oswald.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <JsonLd data={organizationSchema()} />
        <SkipLink />
        <PageLoader />
        <CustomCursor />
        <DisableRightClick />
        <Header />
        <main id="main-content" className="flex-1 overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <ScrollToTopButton />
        <WhatsAppButton />
      </body>
      {/* GA4: set NEXT_PUBLIC_GA_ID in .env.local to enable. See .env.example. */}
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}

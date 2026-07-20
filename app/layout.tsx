import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTopButton from "@/components/layout/ScrollToTopButton";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import PageLoader from "@/components/layout/PageLoader";
import CustomCursor from "@/components/layout/CustomCursor";
import DisableRightClick from "@/components/layout/DisableRightClick";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Arth Fitness | Fitness Equipment Manufacturer in India",
    template: "%s | Arth Fitness",
  },
  description:
    "Arth Fitness is a Delhi-based manufacturer of dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells, serving gyms, dealers and exporters across India.",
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
    <html lang="en" className={`${inter.variable} ${oswald.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <PageLoader />
        <CustomCursor />
        <DisableRightClick />
        <Header />
        <main className="flex-1 overflow-x-hidden">{children}</main>
        <Footer />
        <ScrollToTopButton />
        <WhatsAppButton />
      </body>
    </html>
  );
}

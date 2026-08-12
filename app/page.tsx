import type { Metadata } from "next";
import HeroCarousel from "@/components/home/HeroCarousel";
import AboutSummary from "@/components/home/AboutSummary";
import ProductShowcaseGrid from "@/components/home/ProductShowcaseGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhatSetsUsApart from "@/components/home/WhatSetsUsApart";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import WhoWeServe from "@/components/home/WhoWeServe";
import FAQAccordion from "@/components/home/FAQAccordion";
import BrandMarquee from "@/components/home/BrandMarquee";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema, faqSchema } from "@/lib/schema/builders";
import { faqs } from "@/lib/content/home";

const title = "Fitness Equipment Manufacturer in India | Arth Fitness";
const description =
  "Arth Fitness is a Delhi-based manufacturer of dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells, serving gyms, dealers and exporters across India. Manufacturing since 1984.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
  twitter: { title, description },
};

export default function Home() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <JsonLd data={faqSchema(faqs)} />
      <HeroCarousel />
      <AboutSummary />
      <ProductShowcaseGrid />
      <FeaturedProducts />
      <WhatSetsUsApart />
      <WhyChooseUs />
      <WhoWeServe />
      <BrandMarquee />
      <FAQAccordion />
    </>
  );
}

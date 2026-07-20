import HeroCarousel from "@/components/home/HeroCarousel";
import AboutSummary from "@/components/home/AboutSummary";
import ProductShowcaseGrid from "@/components/home/ProductShowcaseGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import WhatSetsUsApart from "@/components/home/WhatSetsUsApart";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import WhoWeServe from "@/components/home/WhoWeServe";
import FAQAccordion from "@/components/home/FAQAccordion";
import BrandMarquee from "@/components/home/BrandMarquee";

export default function Home() {
  return (
    <>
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

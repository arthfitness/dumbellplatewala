import type { Metadata } from "next";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import AboutHero from "@/components/about/AboutHero";
import WhoWeAre from "@/components/about/WhoWeAre";
import CompanyVideo from "@/components/about/CompanyVideo";
import BrandTiers from "@/components/about/BrandTiers";
import MissionVision from "@/components/about/MissionVision";
import WhyChooseArthFitness from "@/components/about/WhyChooseArthFitness";
import Certifications from "@/components/about/Certifications";
import ContactInfoBlock from "@/components/shared/ContactInfoBlock";
import SectionHeading from "@/components/shared/SectionHeading";
import CtaBanner from "@/components/shared/CtaBanner";

const title = "About Arth Fitness — Gym Equipment Manufacturer Since 1984";
const description =
  "Arth Fitness Private Limited is an ISO 9001:2008 certified manufacturer of dumbbells, weight plates, kettlebells and mats, operating from New Delhi since 1984.";

export const metadata: Metadata = {
  // absolute: "About Arth Fitness ..." already names the brand; the template would repeat it.
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, url: "/about" },
  twitter: { title, description },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <AboutHero />
      <WhoWeAre />
      <CompanyVideo />
      <BrandTiers />
      <MissionVision />
      <WhyChooseArthFitness />
      <Certifications />
      <section className="bg-surface-alt py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Get In Touch" title="Visit or Contact Our Facility" />
          <div className="mt-10">
            <ContactInfoBlock />
          </div>
        </div>
      </section>
      <CtaBanner />
    </>
  );
}

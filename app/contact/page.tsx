import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { CreditCard } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ContactForm from "@/components/shared/ContactForm";
import ContactInfoBlock from "@/components/shared/ContactInfoBlock";
import MapEmbed from "@/components/shared/MapEmbed";
import { site } from "@/lib/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema } from "@/lib/schema/builders";

const title = "Contact Us";
const description = "Get in touch with Arth Fitness for bulk orders, dealership enquiries and product questions.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact" },
  twitter: { title, description },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessSchema()} />
      <Breadcrumbs items={[{ label: "Contact Us" }]} />

      <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h1 className="font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg text-white/70">{site.legalName}</p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_380px] lg:px-8">
          <RevealOnScroll direction="right">
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </RevealOnScroll>

          <RevealOnScroll direction="left" className="flex flex-col gap-6">
            <div className="relative aspect-[371/245] overflow-hidden rounded-2xl border border-border bg-ink">
              <Image
                src="/images/contact/team-v2.jpg"
                alt="Arth Fitness team"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 380px, 100vw"
              />
            </div>
            <ContactInfoBlock className="grid-cols-1" />
            <a
              href={site.paymentLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border-2 border-flame-500 px-6 py-4 text-sm font-semibold uppercase tracking-wide text-flame-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-flame-500 hover:text-white"
            >
              <CreditCard size={18} />
              Pay Online
            </a>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface-alt pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <MapEmbed />
          </RevealOnScroll>
        </div>
      </section>
    </>
  );
}

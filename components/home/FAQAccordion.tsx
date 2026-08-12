import Image from "next/image";
import { faqImage, faqs } from "@/lib/content/home";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import FaqList from "@/components/shared/FaqList";

export default function FAQAccordion() {
  return (
    <section className="bg-surface-alt py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />

        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <RevealOnScroll direction="right" className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="relative aspect-[6/5] w-full overflow-hidden rounded-2xl bg-ink shadow-xl">
              <Image
                src={faqImage}
                alt="Arth Fitness equipment"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 34rem, 100vw"
              />
            </div>
          </RevealOnScroll>

          <FaqList items={faqs} />
        </div>
      </div>
    </section>
  );
}

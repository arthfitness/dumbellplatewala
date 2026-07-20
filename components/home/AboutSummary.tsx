import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/content/site";
import Counter from "@/components/shared/Counter";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function AboutSummary() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <RevealOnScroll direction="right" className="relative">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
            <Image
              src="/images/home/about-experience.png"
              alt="Arth Fitness manufacturing facility"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 32rem, 100vw"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 flex flex-col items-center rounded-2xl bg-flame-500 px-8 py-6 text-white shadow-xl shadow-flame-500/30 sm:-right-8">
            <Counter value={site.stats[0].value} suffix={site.stats[0].suffix} className="font-heading text-4xl font-bold" />
            <span className="mt-1 text-center text-xs font-medium uppercase tracking-wide">
              Years Experience
            </span>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="left">
          <span className="section-heading-eyebrow text-xs font-semibold uppercase text-flame-600">
            About Arth Fitness
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold uppercase tracking-tight text-ink sm:text-4xl">
            {site.tagline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Founded in {site.foundedYear}, Arth Fitness has grown into a trusted manufacturer of
            dumbbells, hex dumbbells, weight plates, rubber mats and kettlebells. Every product is
            built at our own facility in Naresh Park Extn. Industrial Area, New Delhi, giving us
            full control over quality from raw material to finished piece.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            We supply gyms, dealers, distributors and exporters across India and beyond, backed by
            {" "}{site.certification} manufacturing standards.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3 text-sm font-semibold uppercase tracking-wide text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-flame-500 hover:bg-flame-500 hover:text-white"
          >
            More About Us
            <ArrowRight size={16} />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}

import { site } from "@/lib/content/site";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function BrandTiers() {
  return (
    <section className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="What We Do" title="Three Brands, One Standard of Quality" />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {site.brandTiers.map((brand, i) => (
            <RevealOnScroll key={brand.name} delay={i * 0.1}>
              <div className="group h-full rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="section-heading-eyebrow text-xs font-semibold uppercase text-flame-600">
                  {brand.tier}
                </span>
                <h3 className="mt-2 font-heading text-2xl font-bold uppercase tracking-wide text-ink">
                  {brand.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{brand.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

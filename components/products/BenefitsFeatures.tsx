import { CheckCircle2, Sparkles } from "lucide-react";
import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function BenefitsFeatures({ category }: { category: ProductCategory }) {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Product Details"
          title={`${category.name} Applications & Key Features`}
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <RevealOnScroll direction="right" className="rounded-2xl border border-border bg-surface-alt p-8">
            <div className="flex items-center gap-3">
              <Sparkles size={22} className="text-flame-500" />
              <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-ink">
                Applications & Benefits
              </h3>
            </div>
            <ul className="mt-6 space-y-3">
              {category.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-muted">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-flame-500" />
                  {b}
                </li>
              ))}
            </ul>
          </RevealOnScroll>

          <RevealOnScroll direction="left" className="rounded-2xl border border-border bg-surface-alt p-8">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={22} className="text-flame-500" />
              <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-ink">
                Key Features
              </h3>
            </div>
            <ul className="mt-6 space-y-3">
              {category.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-muted">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-flame-500" />
                  {f}
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

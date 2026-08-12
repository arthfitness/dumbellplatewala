import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function HowToChoose({ category }: { category: ProductCategory }) {
  if (!category.howToChoose) return null;

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Buying Guide" title={`How to Choose the Right ${category.name}`} />
        <RevealOnScroll className="mt-10">
          <p className="text-base leading-relaxed text-muted">{category.howToChoose}</p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

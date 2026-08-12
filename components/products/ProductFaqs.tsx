import type { ProductCategory } from "@/lib/content/products";
import SectionHeading from "@/components/shared/SectionHeading";
import FaqList from "@/components/shared/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema/builders";

export default function ProductFaqs({ category }: { category: ProductCategory }) {
  if (category.faqs.length === 0) return null;

  return (
    <section className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <JsonLd data={faqSchema(category.faqs)} />
        <SectionHeading eyebrow="Questions" title="Frequently Asked Questions" />
        <div className="mt-10">
          <FaqList items={category.faqs} />
        </div>
      </div>
    </section>
  );
}

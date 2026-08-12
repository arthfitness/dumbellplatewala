import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function SpecificationsTable({ category }: { category: ProductCategory }) {
  if (category.specs.length === 0) return null;

  return (
    <section className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Specifications" title={`${category.name} Specifications`} />
        <RevealOnScroll className="mt-10">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[420px] text-left text-sm">
              <tbody>
                {category.specs.map((spec, idx) => (
                  <tr
                    key={spec.label}
                    className={`transition-colors hover:bg-flame-50 ${idx % 2 === 0 ? "bg-surface" : "bg-surface-alt"}`}
                  >
                    <td className="w-1/3 px-4 py-2.5 font-medium uppercase tracking-wide text-ink">
                      {spec.label}
                    </td>
                    <td className="px-4 py-2.5 text-muted">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

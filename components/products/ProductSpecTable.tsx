import Image from "next/image";
import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function ProductSpecTable({ category }: { category: ProductCategory }) {
  return (
    <section className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Catalog" title={`${category.name} Range & Pricing`} />

        <div className="mt-14 space-y-14">
          {category.lines.map((line, i) => (
            <RevealOnScroll key={line.name} delay={Math.min(i * 0.05, 0.3)}>
              <div className="grid grid-cols-1 gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-[280px_1fr]">
                <div className="group relative aspect-square overflow-hidden rounded-xl border-2 border-border bg-ink">
                  <Image
                    src={line.image}
                    alt={`${line.name} manufactured by Arth Fitness`}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    sizes="(min-width: 1024px) 280px, 100vw"
                  />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-semibold uppercase tracking-wide text-ink">
                    {line.name}
                  </h3>
                  <div className="mt-5 overflow-x-auto rounded-lg border border-border">
                    <table className="w-full min-w-[420px] text-left text-sm">
                      <thead>
                        <tr className="bg-ink text-white">
                          <th className="px-4 py-3 font-medium uppercase tracking-wide">Size</th>
                          <th className="px-4 py-3 font-medium uppercase tracking-wide">Product Code</th>
                          <th className="px-4 py-3 font-medium uppercase tracking-wide">MRP (₹)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {line.rows.map((row, idx) => (
                          <tr
                            key={row.code}
                            className={`transition-colors hover:bg-flame-50 ${idx % 2 === 0 ? "bg-surface" : "bg-surface-alt"}`}
                          >
                            <td className="px-4 py-2.5 text-ink">{row.size}</td>
                            <td className="px-4 py-2.5 text-muted">{row.code}</td>
                            <td className="px-4 py-2.5 font-semibold text-ink">₹{row.mrp.toLocaleString("en-IN")}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

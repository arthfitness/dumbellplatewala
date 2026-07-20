import { Factory, Ship, Truck } from "lucide-react";
import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

const blocks = (category: ProductCategory) => [
  { title: `${category.name} Manufacturer`, text: category.manufacturer, icon: Factory },
  { title: `${category.name} Supplier`, text: category.supplier, icon: Truck },
  { title: `${category.name} Exporter`, text: category.exporter, icon: Ship },
];

export default function ManufacturerSupplierExporter({ category }: { category: ProductCategory }) {
  return (
    <section className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {blocks(category).map((block, i) => (
            <RevealOnScroll key={block.title} delay={i * 0.1}>
              <div className="group h-full rounded-2xl border border-border p-7 transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:shadow-lg hover:shadow-flame-500/10">
                <block.icon size={26} className="text-flame-500" />
                <h3 className="mt-4 font-heading text-base font-semibold uppercase tracking-wide text-ink">
                  {block.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{block.text}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

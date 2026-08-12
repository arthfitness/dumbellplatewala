import type { ProductCategory, ProductLine } from "@/lib/content/products";
import { site } from "@/lib/content/site";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

const COATING_KEYWORDS = ["PU", "PVC", "Vinyl", "Rubber", "Cast Iron", "Iron"];

function detectCoating(name: string): string {
  const match = COATING_KEYWORDS.find((kw) => name.toLowerCase().includes(kw.toLowerCase()));
  return match ?? "—";
}

function priceRange(line: ProductLine) {
  const prices = line.rows.map((r) => r.mrp);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

/** Matches against the site's real brand-tier data (About page) rather than guessing — "—" when a line's name doesn't carry one of those brand names. */
function brandTier(name: string): string {
  const brand = site.brandTiers.find((b) => name.toLowerCase().includes(b.name.toLowerCase()));
  return brand?.tier ?? "—";
}

export default function CompareRange({ category }: { category: ProductCategory }) {
  if (category.lines.length < 2) return null;

  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Compare" title={`Compare Our ${category.name} Range`} />
        <RevealOnScroll className="mt-10">
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-ink text-white">
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Family</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Brand Tier</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Coating</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Best For</th>
                  <th className="px-4 py-3 font-medium uppercase tracking-wide">Price Band</th>
                </tr>
              </thead>
              <tbody>
                {category.lines.map((line, idx) => {
                  const { min, max } = priceRange(line);
                  return (
                    <tr
                      key={line.name}
                      className={`transition-colors hover:bg-flame-50 ${idx % 2 === 0 ? "bg-surface" : "bg-surface-alt"}`}
                    >
                      <td className="px-4 py-2.5 font-semibold text-ink">{line.name}</td>
                      <td className="px-4 py-2.5 text-muted">{brandTier(line.name)}</td>
                      <td className="px-4 py-2.5 text-muted">{detectCoating(line.name)}</td>
                      <td className="px-4 py-2.5 text-muted">{category.benefits[0]}</td>
                      <td className="px-4 py-2.5 text-muted">
                        ₹{min.toLocaleString("en-IN")}–₹{max.toLocaleString("en-IN")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

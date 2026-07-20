import Breadcrumbs from "@/components/shared/Breadcrumbs";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export type LegalSection = { heading: string; body: string[] };

export default function LegalLayout({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Breadcrumbs items={[{ label: title }]} />
      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h1 className="font-heading text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
          </RevealOnScroll>

          <div className="mt-10 space-y-9">
            {sections.map((section, i) => (
              <RevealOnScroll key={section.heading} delay={Math.min(i * 0.05, 0.3)}>
                <h2 className="font-heading text-lg font-semibold uppercase tracking-wide text-ink">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3">
                  {section.body.map((p, idx) => (
                    <p key={idx} className="text-sm leading-relaxed text-muted">
                      {p}
                    </p>
                  ))}
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

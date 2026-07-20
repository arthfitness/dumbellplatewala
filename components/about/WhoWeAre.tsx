import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function WhoWeAre() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <span className="section-heading-eyebrow text-xs font-semibold uppercase text-flame-600">
            Who Are We
          </span>
          <h2 className="mt-3 font-heading text-3xl font-semibold uppercase tracking-tight text-ink sm:text-4xl">
            A Leading Fitness Equipment Manufacturer
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Arth Fitness operates through a multi-channel distribution network that reaches gym
            owners, dealers, distributors and exporters across India and beyond. From our own
            manufacturing facility, we control every stage of production, from raw material
            selection to final finishing, so every product that leaves our floor meets a
            consistent standard.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

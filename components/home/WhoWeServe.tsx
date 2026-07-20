import { whoWeServe } from "@/lib/content/home";
import { iconMap } from "@/lib/icon-map";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function WhoWeServe() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Who We Serve" title="We Proudly Supply Our Products To" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {whoWeServe.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <RevealOnScroll key={item.title} delay={i * 0.08}>
                <div className="group flex h-full flex-col items-center rounded-2xl border border-border p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:shadow-lg hover:shadow-flame-500/10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-flame-50 text-flame-600 transition-colors duration-300 group-hover:bg-flame-500 group-hover:text-white">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-4 font-heading text-sm font-semibold uppercase tracking-wide text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}

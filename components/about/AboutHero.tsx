import { BadgeCheck } from "lucide-react";
import { site } from "@/lib/content/site";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <span className="inline-flex items-center gap-2 rounded-full border border-flame-500/40 bg-flame-500/10 px-4 py-1.5 text-xs font-semibold uppercase text-flame-400">
            <BadgeCheck size={14} />
            {site.certification}
          </span>
          <h1 className="mt-5 font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
            About {site.legalName}
          </h1>
          <p className="mt-5 text-lg text-white/70">
            Safest &amp; stylish rubberised dumbbells, weight plates, kettlebells and mats, manufactured
            in New Delhi since {site.foundedYear}.
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

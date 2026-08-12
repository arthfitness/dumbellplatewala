import Image from "next/image";
import { brandLogos } from "@/lib/content/home";

export default function BrandMarquee() {
  const track = [...brandLogos, ...brandLogos];

  return (
    <section className="border-y border-border bg-surface py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="section-heading-eyebrow mb-8 text-center text-xs font-semibold uppercase text-muted">
          Our Brand
        </p>
      </div>
      <div className="group relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-surface to-transparent" />
        <div className="flex w-max animate-marquee gap-8 group-hover:[animation-play-state:paused]">
          {track.map((brand, i) => (
            <div
              key={`${brand.name}-${i}`}
              className="relative h-32 w-60 shrink-0 transition-transform duration-300 hover:scale-105 sm:h-40 sm:w-72"
            >
              <Image
                src={brand.image}
                alt={`${brand.name} — Arth Fitness brand partner`}
                fill
                className="object-contain"
                sizes="(min-width: 640px) 288px, 240px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

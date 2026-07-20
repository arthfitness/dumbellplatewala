import Image from "next/image";
import { Target, Telescope } from "lucide-react";
import RevealOnScroll from "@/components/shared/RevealOnScroll";

const items = [
  {
    icon: Target,
    label: "Our Mission",
    title: "Delivering innovative, best-in-class equipment",
    text: "We're committed to delivering innovative, best-in-class products with integrity and excellence, built to earn trust with every rep.",
    image: "/images/about/mission.jpg",
  },
  {
    icon: Telescope,
    label: "Our Vision",
    title: "A global top-50 company by 2035",
    text: "We're working toward becoming a global top-50 company by 2035, measured by revenue, profitability and technology leadership.",
    image: "/images/about/vision.jpg",
  },
] as const;

export default function MissionVision() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {items.map((item, i) => (
            <RevealOnScroll key={item.label} direction={i === 0 ? "right" : "left"}>
              <div className="overflow-hidden rounded-2xl border border-border">
                <div className="relative aspect-[4/3] bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-6"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-2 text-flame-600">
                    <item.icon size={18} />
                    <span className="text-xs font-semibold uppercase tracking-widest">{item.label}</span>
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-semibold uppercase tracking-wide text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

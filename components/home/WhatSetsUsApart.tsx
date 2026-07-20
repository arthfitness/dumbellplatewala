import Image from "next/image";
import { whatSetsUsApart } from "@/lib/content/home";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

export default function WhatSetsUsApart() {
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Edge" title="What Sets Us Apart" light />

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {whatSetsUsApart.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 0.12}>
              <div className="group flex h-full flex-col items-center text-center">
                <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-2 border-flame-500 bg-white transition-colors duration-300 group-hover:bg-flame-500 sm:h-48 sm:w-48">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain p-8 transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 640px) 33vw, 50vw"
                  />
                </div>
                <div className="mt-6 px-2">
                  <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">{item.description}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

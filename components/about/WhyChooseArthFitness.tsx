"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Clock3, PencilRuler, ShieldCheck, MapPinned } from "lucide-react";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

const YOUTUBE_ID = "RliE6FMYJRU";

const items = [
  {
    title: "Expert Design Team",
    description: "In-house expertise shapes every product from concept to finished piece.",
    icon: PencilRuler,
  },
  {
    title: "Quality Manufacturing",
    description: "Robust QA processes run through every stage of production.",
    icon: ShieldCheck,
  },
  {
    title: "Pan-India Access",
    description: "Shipping from our Delhi facility to every state, fast.",
    icon: MapPinned,
  },
  {
    title: "Fast Lead Times",
    description: "Personalised service and dependable turnaround on every order.",
    icon: Clock3,
  },
] as const;

export default function WhyChooseArthFitness() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-surface-alt py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Our Strengths" title="Why Choose Arth Fitness" />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <RevealOnScroll>
            <div>
              <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-ink">
                Dumbbell Drop Test
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                See our dumbbells put through a real drop test, built to survive daily gym use.
              </p>
              <div className="relative mt-5 aspect-video overflow-hidden rounded-2xl border border-border bg-black shadow-xl">
                {playing ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1`}
                    title="Arth Fitness dumbbell drop test video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    aria-label="Play Arth Fitness dumbbell drop test video"
                    onClick={() => setPlaying(true)}
                    className="group absolute inset-0 h-full w-full"
                  >
                    <Image
                      src={`https://i.ytimg.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
                      alt="Arth Fitness dumbbell drop test video thumbnail"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 40rem, 100vw"
                    />
                    <div className="absolute inset-0 bg-ink/30 transition-colors duration-300 group-hover:bg-ink/40" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flame-500 text-white shadow-lg shadow-flame-500/40 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <Play size={28} fill="currentColor" className="ml-1" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {items.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <div className="group h-full rounded-2xl border border-border bg-surface p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:shadow-lg">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-flame-50 text-flame-600 transition-colors duration-300 group-hover:bg-flame-500 group-hover:text-white">
                    <item.icon size={24} />
                  </div>
                  <h3 className="mt-5 font-heading text-sm font-semibold uppercase tracking-wide text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

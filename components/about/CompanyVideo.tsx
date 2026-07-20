"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

const YOUTUBE_ID = "7WvHbC0KZU4";

export default function CompanyVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="See Us In Action" title="Inside Our Production Facility" light />
        <RevealOnScroll className="mt-10">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-xl">
            {playing ? (
              <iframe
                src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1`}
                title="Arth Fitness production facility video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <button
                type="button"
                aria-label="Play Arth Fitness production facility video"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 h-full w-full"
              >
                <Image
                  src={`https://i.ytimg.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
                  alt="Arth Fitness production facility video thumbnail"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 64rem, 100vw"
                />
                <div className="absolute inset-0 bg-ink/30 transition-colors duration-300 group-hover:bg-ink/40" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-flame-500 text-white shadow-lg shadow-flame-500/40 transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <Play size={28} fill="currentColor" className="ml-1" />
                </span>
              </button>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

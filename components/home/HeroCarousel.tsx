"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { heroSlides } from "@/lib/content/home";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5500;

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const paused = hoverPaused || userPaused;
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const textRefs = useRef<Array<HTMLDivElement | null>>([]);
  const touchStartX = useRef<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobileFading, setMobileFading] = useState(false);

  const goTo = useCallback((next: number) => {
    const total = heroSlides.length;
    const target = ((next % total) + total) % total;
    setIndex((current) => {
      if (current === target) return current;
      const outEl = slideRefs.current[current];
      const outText = textRefs.current[current];
      const inEl = slideRefs.current[target];
      const inText = textRefs.current[target];

      gsap.killTweensOf([outEl, outText, inEl, inText]);
      if (outEl) gsap.to(outEl, { opacity: 0, scale: 1.04, duration: 0.7, ease: "power2.inOut" });
      if (outText) gsap.to(outText, { opacity: 0, y: -16, duration: 0.4, ease: "power2.inOut" });
      if (inEl) {
        gsap.fromTo(
          inEl,
          { opacity: 0, scale: 1.1 },
          { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" },
        );
      }
      if (inText) {
        gsap.fromTo(
          inText,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, delay: 0.2, ease: "power3.out" },
        );
      }
      return target;
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [index, paused, goTo]);

  // Sequential fade for the mobile layout (fade out old slide, swap, fade in new one).
  useEffect(() => {
    if (index === mobileIndex) return;
    setMobileFading(true);
    const timer = setTimeout(() => {
      setMobileIndex(index);
      setMobileFading(false);
    }, 260);
    return () => clearTimeout(timer);
  }, [index, mobileIndex]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 50) goTo(index + (delta < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  const activeSlide = heroSlides[mobileIndex];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured products"
      className="relative w-full overflow-hidden bg-ink sm:h-[640px] lg:h-[720px]"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Shared background banner (constant across slides) */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero/banner-bg.webp"
          alt=""
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/20" />
      </div>

      {/* Mobile layout: text stacked above the image so nothing overlaps */}
      <div
        className={cn(
          "relative z-10 flex flex-col items-start gap-6 px-4 pb-16 pt-10 transition-all duration-300 ease-in-out sm:hidden",
          mobileFading ? "-translate-y-2 opacity-0" : "translate-y-0 opacity-100",
        )}
      >
        <div className="w-full max-w-sm">
          <span className="section-heading-eyebrow inline-flex items-center gap-3 text-xs font-semibold uppercase text-flame-400">
            <span className="h-px w-8 bg-flame-400" aria-hidden />
            {activeSlide.label}
          </span>
          <p className="mt-4 font-heading text-3xl font-bold uppercase leading-[1.1] text-white">
            {activeSlide.title}
          </p>
          <p className="mt-4 text-base text-white/70">{activeSlide.subtitle}</p>
          <Link
            href={activeSlide.href}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-flame-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white active:translate-y-0"
          >
            Explore Range
            <ChevronRight size={16} />
          </Link>
        </div>
        <div className="relative h-48 w-full">
          <Image
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.title}
            fill
            priority={mobileIndex === 0}
            className="object-contain object-center drop-shadow-2xl"
            sizes="90vw"
          />
          <button
            aria-label="Previous slide"
            onClick={() => goTo(index - 1)}
            className="absolute left-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition-colors active:bg-flame-500 active:border-flame-500"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next slide"
            onClick={() => goTo(index + 1)}
            className="absolute right-0 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition-colors active:bg-flame-500 active:border-flame-500"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Tablet/desktop layout: crossfade overlay, unchanged */}
      <div className="hidden sm:block sm:h-full">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.id}
            ref={(el) => {
              slideRefs.current[i] = el;
            }}
            className="absolute inset-0"
            style={{ opacity: i === 0 ? 1 : 0 }}
            aria-hidden={i !== index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${heroSlides.length}`}
          >
            <div className="animate-float absolute right-[6%] top-1/2 h-[70%] w-[45%] -translate-y-1/2 lg:right-[10%] lg:w-[38%]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={i === 0}
                className="object-contain object-center drop-shadow-2xl"
                sizes="(min-width: 1024px) 38vw, 45vw"
              />
            </div>
          </div>
        ))}

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">
          {heroSlides.map((slide, i) => (
            <div
              key={slide.id}
              ref={(el) => {
                textRefs.current[i] = el;
              }}
              className="absolute max-w-xl"
              style={{ opacity: i === 0 ? 1 : 0, pointerEvents: i === index ? "auto" : "none" }}
            >
              <span className="section-heading-eyebrow inline-flex items-center gap-3 text-xs font-semibold uppercase text-flame-400">
                <span className="h-px w-8 bg-flame-400" aria-hidden />
                {slide.label}
              </span>
              <p className="mt-5 font-heading text-5xl font-bold uppercase leading-[1.05] text-white lg:text-6xl">
                {slide.title}
              </p>
              <p className="mt-5 text-lg text-white/70">{slide.subtitle}</p>
              <Link
                href={slide.href}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-flame-500 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-flame-600 hover:shadow-lg hover:shadow-flame-500/30 active:translate-y-0"
              >
                Explore Range
                <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Arrows */}
      <button
        aria-label="Previous slide"
        onClick={() => goTo(index - 1)}
        className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition-colors hover:bg-flame-500 hover:border-flame-500 sm:flex sm:left-8"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        aria-label="Next slide"
        onClick={() => goTo(index + 1)}
        className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/20 text-white backdrop-blur transition-colors hover:bg-flame-500 hover:border-flame-500 sm:flex sm:right-8"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots + pause/play control */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        <div className="flex items-center gap-2">
          {heroSlides.map((slide, i) => (
            <button
              key={slide.id}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className={cn(
                // before: expands the tap target to ~24px without affecting layout
                // (absolutely positioned, out of flow) or the dot's own visible size.
                "relative h-2 rounded-full transition-all duration-300 before:absolute before:-inset-2 before:content-['']",
                i === index ? "w-8 bg-flame-500" : "w-2 bg-white/40 hover:bg-white/70",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
          onClick={() => setUserPaused((v) => !v)}
          className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-flame-500 hover:text-flame-400"
        >
          {userPaused ? <Play size={11} fill="currentColor" /> : <Pause size={11} fill="currentColor" />}
        </button>
      </div>
    </section>
  );
}

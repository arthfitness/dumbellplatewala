"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { whyChooseUs } from "@/lib/content/home";
import { iconMap } from "@/lib/icon-map";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";

type Item = (typeof whyChooseUs)[number];

function FeatureCard({ item, index }: { item: Item; index: number }) {
  const Icon = iconMap[item.icon];
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [7, -7]), { stiffness: 300, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-7, 7]), { stiffness: 300, damping: 25 });

  const spotlightX = useTransform(mouseX, (v) => `${v * 100}%`);
  const spotlightY = useTransform(mouseY, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${spotlightX} ${spotlightY}, rgba(255,90,31,0.18), transparent 75%)`;

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  }

  function handleMouseLeave() {
    mouseX.set(0.5);
    mouseY.set(0.5);
  }

  return (
    <RevealOnScroll delay={index * 0.1} className="h-full [perspective:1000px]">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-8 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-flame-500/10"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />

        <span
          aria-hidden
          className="pointer-events-none absolute -top-4 right-3 select-none font-heading text-7xl font-bold text-ink/[0.04] transition-colors duration-300 group-hover:text-flame-500/10"
          style={{ transform: "translateZ(15px)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        <div style={{ transform: "translateZ(35px)" }} className="relative">
          <div
            className="inline-flex animate-float rounded-xl bg-flame-50 p-3 text-flame-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6"
            style={{ animationDelay: `${index * 0.5}s` }}
          >
            <Icon size={26} />
          </div>

          <h3 className="mt-5 font-heading text-base font-semibold uppercase tracking-wide text-ink">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>

          <span className="mt-5 block h-0.5 w-8 rounded-full bg-flame-500 transition-all duration-300 ease-out group-hover:w-16" />
        </div>
      </motion.div>
    </RevealOnScroll>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="bg-surface-alt py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Arth Fitness" title="Why Choose Arth Fitness" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <FeatureCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

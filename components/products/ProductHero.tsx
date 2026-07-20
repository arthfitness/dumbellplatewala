"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { isPageLoaderDone, onPageLoaderDone } from "@/lib/loader-state";

export default function ProductHero({ category }: { category: ProductCategory }) {
  // On a hard load the splash screen (PageLoader) covers the hero for ~2s.
  // Waiting for it to clear means the drop is actually seen instead of
  // finishing invisibly behind the splash; on client-side navigation the
  // splash never runs, so this resolves true immediately.
  const [ready, setReady] = useState(isPageLoaderDone);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    if (ready) return;
    return onPageLoaderDone(() => setReady(true));
  }, [ready]);

  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
        }}
      />
      {/* impact flash: brief flare through the grid when the heading lands */}
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--color-flame-500)_0%,transparent_60%)]"
        initial={{ opacity: 0 }}
        animate={landed ? { opacity: [0, 0.22, 0] } : {}}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />

      <motion.div
        className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
        animate={landed ? { x: [0, -3, 3, -2, 1, 0] } : {}}
        transition={{ duration: 0.35, ease: "easeOut" }}
      >
        <RevealOnScroll>
          <span className="section-heading-eyebrow inline-block rounded-full border border-flame-500/40 bg-flame-500/10 px-4 py-1.5 text-xs font-semibold uppercase text-flame-400">
            {category.bannerLabel}
          </span>
        </RevealOnScroll>

        <div className="relative mt-5">
          {/* shockwave rings, only fired once the heading has landed */}
          {landed && (
            <>
              <motion.span
                className="pointer-events-none absolute inset-0 z-0 m-auto h-16 w-16 rounded-full border-2 border-flame-500/70 sm:h-24 sm:w-24"
                initial={{ opacity: 0.7, scale: 0.3 }}
                animate={{ opacity: 0, scale: 3 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              />
              <motion.span
                className="pointer-events-none absolute inset-0 z-0 m-auto h-16 w-16 rounded-full border border-flame-500/50 sm:h-24 sm:w-24"
                initial={{ opacity: 0.5, scale: 0.3 }}
                animate={{ opacity: 0, scale: 2.1 }}
                transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
              />
            </>
          )}
          <motion.h1
            className="relative z-10 font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-5xl"
            initial={{ y: -140, opacity: 0 }}
            animate={ready ? { y: 0, opacity: 1 } : undefined}
            transition={{
              y: { type: "spring", stiffness: 340, damping: 20, delay: 0.15 },
              opacity: { duration: 0.2, delay: 0.15 },
            }}
            onAnimationComplete={() => setLanded(true)}
          >
            {category.heroTitle}
          </motion.h1>
        </div>

        <RevealOnScroll delay={0.15}>
          <p className="mt-5 text-lg text-white/70">{category.heroSubtitle}</p>
          <p className="mt-4 text-base leading-relaxed text-white/60">{category.intro}</p>
        </RevealOnScroll>
      </motion.div>
    </section>
  );
}

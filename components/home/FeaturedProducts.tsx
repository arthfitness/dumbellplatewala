"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { featuredProducts } from "@/lib/content/home";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import { cn } from "@/lib/utils";

export default function FeaturedProducts() {
  const [active, setActive] = useState(0);
  const current = featuredProducts[active];

  return (
    <section className="bg-surface-alt py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <RevealOnScroll className="mx-0 text-left">
            <span className="section-heading-eyebrow inline-flex items-center gap-3 text-xs font-semibold uppercase text-flame-600">
              <span className="h-px w-8 bg-flame-500" aria-hidden />
              Gym &amp; Fitness Training
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Our Arth Fitness Products
            </h2>
          </RevealOnScroll>
          <span className="hidden rounded-md bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white sm:inline-block">
            Arth Fitness Products
          </span>
        </div>

        <RevealOnScroll delay={0.1} className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* Tab list */}
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1">
              {featuredProducts.map((product, i) => (
                <button
                  key={product.slug}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative overflow-hidden rounded-lg px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide transition-colors duration-200 lg:text-left",
                    active === i ? "text-white" : "bg-surface-dim text-ink hover:bg-border",
                  )}
                >
                  {active === i && (
                    <motion.span
                      layoutId="active-product-tab"
                      className="absolute inset-0 rounded-lg bg-flame-500"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{product.name}</span>
                </button>
              ))}
            </div>
            <Link
              href="/products/dumbbell"
              className="mt-3 block rounded-lg bg-flame-500 px-6 py-4 text-center text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-flame-600"
            >
              View More
            </Link>
          </div>

          {/* Panel */}
          <div className="overflow-hidden rounded-2xl bg-ink">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="grid grid-cols-1 gap-8 p-6 sm:grid-cols-2 sm:p-10"
              >
                <div className="rounded-xl bg-white p-3">
                  <div className="relative aspect-square overflow-hidden rounded-md">
                    <Image
                      src={current.image}
                      alt={current.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 320px, 90vw"
                    />
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">{current.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70">{current.description}</p>
                  <Link
                    href={`/products/${current.slug}`}
                    className="mt-6 inline-flex w-fit items-center justify-center rounded-md bg-flame-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-flame-600 hover:shadow-lg hover:shadow-flame-500/30"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

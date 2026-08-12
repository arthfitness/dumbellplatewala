"use client";

import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/content/site";
import { SITE } from "@/lib/site-config";
import { analytics } from "@/lib/analytics";
import RevealOnScroll from "./RevealOnScroll";

export default function CtaBanner({
  title = "Ready to place a bulk order?",
  description = "Talk to our team for pricing, customisation and pan-India delivery timelines.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="bg-gradient-to-br from-flame-600 via-flame-500 to-flame-600 py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <RevealOnScroll>
          <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/85">{description}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-flame-600 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
            <a
              href={`tel:${site.phones[0].replace(/\s/g, "")}`}
              onClick={() => analytics.phoneClick("cta_banner")}
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/70 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 active:translate-y-0"
            >
              <Phone size={16} />
              {site.phones[0]}
            </a>
          </div>
          <p className="mt-6 text-xs text-white/70">
            Manufacturing since {SITE.founded} · GST {SITE.gst} · Pan-India dispatch · Bulk orders welcome
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}

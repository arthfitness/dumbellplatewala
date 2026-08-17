import type { Metadata } from "next";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import CtaBanner from "@/components/shared/CtaBanner";
import BlogCard from "@/components/blog/BlogCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { collectionPageSchema } from "@/lib/schema/builders";
import { SITE } from "@/lib/site-config";
import { blogPosts } from "@/lib/content/blog";

const title = "Gym Equipment Buying Guides for Trade Buyers | Arth Fitness";
const description =
  "Buying guides for gym owners, dealers and distributors — specifying flooring, plates, dumbbells and kettlebells for commercial floors, plus bulk ordering and export.";

export const metadata: Metadata = {
  // absolute: title already contains the brand once; the root template would double it.
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, url: "/blog" },
  twitter: { title, description },
};

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={collectionPageSchema({
          name: title,
          description,
          url: `${SITE.domain}/blog`,
          items: blogPosts.map((p) => ({
            name: p.h1,
            url: `${SITE.domain}/blog/${p.slug}`,
          })),
        })}
      />
      <Breadcrumbs items={[{ label: "Blog" }]} />

      <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <RevealOnScroll>
            <span className="section-heading-eyebrow inline-block rounded-full border border-flame-500/40 bg-flame-500/10 px-4 py-1.5 text-xs font-semibold uppercase text-flame-400">
              Buying Guides
            </span>
            <h1 className="mt-5 font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-5xl">
              Guides for Gym Owners, Dealers and Distributors
            </h1>
            <p className="mt-5 text-lg text-white/70">
              Specification and sourcing guides written for people buying commercial quantities —
              not home-gym shopping advice.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <RevealOnScroll key={post.slug} delay={Math.min(i * 0.05, 0.3)}>
                <BlogCard post={post} />
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a specification or a bulk quote?"
        description="Tell us the floor you are fitting out and we will quote against it rather than against a catalogue list."
      />
    </>
  );
}

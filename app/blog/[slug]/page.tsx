import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import FaqList from "@/components/shared/FaqList";
import BlogBody from "@/components/blog/BlogBody";
import BlogCard from "@/components/blog/BlogCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema, faqSchema } from "@/lib/schema/builders";
import { SITE } from "@/lib/site-config";
import { blogPosts, getBlogPost, getRelatedPosts } from "@/lib/content/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    // `absolute` bypasses the root layout's "%s | Arth Fitness" template.
    // Post titles already carry the brand exactly once; without this they
    // render as "... | Arth Fitness | Arth Fitness".
    title: { absolute: post.title },
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      images: [post.image],
      publishedTime: post.datePublished,
    },
    twitter: { title: post.title, description: post.description, images: [post.image] },
  };
}

const DATE_FORMAT: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
};

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);
  const url = `${SITE.domain}/blog/${post.slug}`;
  const published = new Date(post.datePublished).toLocaleDateString("en-IN", DATE_FORMAT);

  return (
    <>
      <JsonLd
        data={articleSchema({
          headline: post.h1,
          description: post.description,
          url,
          image: `${SITE.domain}${post.image}`,
          datePublished: post.datePublished,
          dateModified: post.dateModified,
        })}
      />
      {post.faqs && post.faqs.length > 0 && <JsonLd data={faqSchema(post.faqs)} />}

      <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.h1 }]} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ink py-16 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 16px)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <span className="section-heading-eyebrow inline-block rounded-full border border-flame-500/40 bg-flame-500/10 px-4 py-1.5 text-xs font-semibold uppercase text-flame-400">
              {post.category}
            </span>
            <h1 className="mt-5 font-heading text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
              {post.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/70">{post.description}</p>
            <p className="mt-6 text-sm text-white/50">
              <time dateTime={post.datePublished}>{published}</time>
              <span aria-hidden> · </span>
              {post.readingTimeMinutes} min read
              <span aria-hidden> · </span>
              {SITE.name}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Body — max-w-[68ch] keeps line length in the readable 60-75 character band. */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-[68ch] px-4 sm:px-6 lg:px-8">
          <figure className="mb-10">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-white">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                priority
                className="object-contain p-8"
                sizes="(min-width: 1024px) 68ch, 100vw"
              />
            </div>
          </figure>

          <BlogBody blocks={post.body} />

          {post.faqs && post.faqs.length > 0 && (
            <div className="mt-14">
              <h2 className="font-heading text-2xl font-semibold uppercase tracking-tight text-ink sm:text-3xl">
                Common questions
              </h2>
              <div className="mt-8">
                <FaqList items={post.faqs} />
              </div>
            </div>
          )}

          {/* Product links */}
          {post.productLinks.length > 0 && (
            <div className="mt-14 rounded-2xl border border-border bg-surface-alt p-7">
              <p className="font-heading text-sm font-semibold uppercase tracking-wide text-ink">
                Referenced in this guide
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {post.productLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-flame-500 hover:text-flame-600"
                  >
                    {link.label}
                    <ArrowRight size={14} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* B2B CTA — quote request, not consumer checkout */}
      <section className="bg-gradient-to-br from-flame-600 via-flame-500 to-flame-600 py-16">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <RevealOnScroll>
            <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
              Specifying an order? Talk to the people who make it
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-white/85">
              Send us your floor plan, category mix or target volume and we will quote against it —
              including samples of the exact grade you are considering.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-flame-600 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
              >
                Request a bulk quote
                <ArrowRight size={16} />
              </Link>
            </div>
            <p className="mt-6 text-xs text-white/70">
              Manufacturing since {SITE.founded} · GST {SITE.gst} · Pan-India dispatch · Bulk orders
              welcome
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Keep Reading" title="Related Guides" />
            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <RevealOnScroll key={r.slug} delay={Math.min(i * 0.06, 0.3)}>
                  <BlogCard post={r} />
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SectionHeading from "@/components/shared/SectionHeading";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import ContactInfoBlock from "@/components/shared/ContactInfoBlock";
import { mainNav, footerLegalNav } from "@/lib/content/nav";
import { marketCities } from "@/lib/content/market-cities";
import { blogPosts } from "@/lib/content/blog";

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Browse every page on the Arth Fitness website.",
  alternates: { canonical: "/sitemap" },
};

export default function SitemapPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Sitemap" }]} />

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Site Directory" title="Sitemap" align="left" className="mx-0 text-left" />

          <RevealOnScroll className="mt-10">
            <ul className="space-y-1">
              {mainNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-flame-50 hover:text-flame-600"
                  >
                    <span aria-hidden>🏋🏽‍♀️</span>
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="ml-9 space-y-1 border-l border-border pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-flame-50 hover:text-flame-600"
                          >
                            <span aria-hidden>🏋🏽‍♀️</span>
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.label === "Market Area" && (
                    <ul className="ml-9 space-y-1 border-l border-border pl-4">
                      {marketCities.map((city) => (
                        <li key={city.slug}>
                          <Link
                            href={`/market-area/${city.slug}`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-flame-50 hover:text-flame-600"
                          >
                            <span aria-hidden>🏋🏽‍♀️</span>
                            {city.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {item.label === "Blog" && (
                    <ul className="ml-9 space-y-1 border-l border-border pl-4">
                      {blogPosts.map((post) => (
                        <li key={post.slug}>
                          <Link
                            href={`/blog/${post.slug}`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-flame-50 hover:text-flame-600"
                          >
                            <span aria-hidden>🏋🏽‍♀️</span>
                            {post.h1}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-border pt-4">
              <ul className="space-y-1">
                {footerLegalNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium text-ink transition-colors hover:bg-flame-50 hover:text-flame-600"
                    >
                      <span aria-hidden>🏋🏽‍♀️</span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="bg-surface-alt py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ContactInfoBlock />
        </div>
      </section>
    </>
  );
}

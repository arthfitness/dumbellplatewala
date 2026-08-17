import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/content/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="h-full">
      <Link
        href={`/blog/${post.slug}`}
        className="group block h-full overflow-hidden rounded-2xl border border-border transition-all duration-300 hover:-translate-y-1 hover:border-flame-500 hover:shadow-lg"
      >
        <div className="relative aspect-[16/9] bg-white">
          <Image
            src={post.image}
            alt={post.imageAlt}
            fill
            className="object-contain p-6 transition-transform duration-500 group-hover:scale-105"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <div className="p-6">
          <span className="section-heading-eyebrow text-xs font-semibold uppercase text-flame-600">
            {post.category}
          </span>
          <h3 className="mt-2 font-heading text-lg font-semibold uppercase leading-snug tracking-wide text-ink">
            {post.h1}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
          <span className="mt-4 inline-flex items-center text-sm font-semibold uppercase tracking-wide text-flame-600">
            Read the guide →
          </span>
        </div>
      </Link>
    </article>
  );
}

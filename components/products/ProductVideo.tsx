import type { ProductCategory } from "@/lib/content/products";
import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import YouTubeFacade from "@/components/shared/YouTubeFacade";
import { JsonLd } from "@/components/seo/JsonLd";
import { videoSchema } from "@/lib/schema/builders";

export default function ProductVideo({ category }: { category: ProductCategory }) {
  if (!category.videoId) return null;

  const title = `${category.name} drop test — Arth Fitness`;

  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <JsonLd
          data={videoSchema({
            name: title,
            description: `Durability demonstration of Arth Fitness ${category.name.toLowerCase()}s.`,
            thumbnailUrl: `https://i.ytimg.com/vi/${category.videoId}/hqdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${category.videoId}`,
            contentUrl: `https://www.youtube.com/watch?v=${category.videoId}`,
          })}
        />
        <SectionHeading eyebrow="See It In Action" title={`${category.name} Drop Test`} light />
        <RevealOnScroll className="mt-10">
          <YouTubeFacade videoId={category.videoId} title={title} />
        </RevealOnScroll>
      </div>
    </section>
  );
}

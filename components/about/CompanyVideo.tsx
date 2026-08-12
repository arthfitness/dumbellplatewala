import RevealOnScroll from "@/components/shared/RevealOnScroll";
import SectionHeading from "@/components/shared/SectionHeading";
import YouTubeFacade from "@/components/shared/YouTubeFacade";
import { JsonLd } from "@/components/seo/JsonLd";
import { videoSchema } from "@/lib/schema/builders";

const YOUTUBE_ID = "7WvHbC0KZU4";
const TITLE = "Arth Fitness production facility video";

export default function CompanyVideo() {
  return (
    <section className="bg-ink py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <JsonLd
          data={videoSchema({
            name: TITLE,
            description: "A look inside the Arth Fitness manufacturing facility in New Delhi.",
            thumbnailUrl: `https://i.ytimg.com/vi/${YOUTUBE_ID}/hqdefault.jpg`,
            embedUrl: `https://www.youtube.com/embed/${YOUTUBE_ID}`,
            contentUrl: `https://www.youtube.com/watch?v=${YOUTUBE_ID}`,
          })}
        />
        <SectionHeading eyebrow="See Us In Action" title="Inside Our Production Facility" light />
        <RevealOnScroll className="mt-10">
          <YouTubeFacade videoId={YOUTUBE_ID} title={TITLE} />
        </RevealOnScroll>
      </div>
    </section>
  );
}

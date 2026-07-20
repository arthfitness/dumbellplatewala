import { site } from "@/lib/content/site";

export default function MapEmbed({ className }: { className?: string }) {
  return (
    <div className={className}>
      <iframe
        title="Arth Fitness location"
        src={site.mapEmbedSrc}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full min-h-[320px] rounded-2xl border border-border grayscale-[0.15]"
      />
    </div>
  );
}

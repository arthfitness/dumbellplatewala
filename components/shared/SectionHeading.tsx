import { cn } from "@/lib/utils";
import RevealOnScroll from "./RevealOnScroll";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <RevealOnScroll
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "section-heading-eyebrow mb-3 inline-block text-xs font-semibold uppercase",
            light ? "text-flame-400" : "text-flame-600",
          )}
        >
          {eyebrow}
        </span>
      )}
      <Heading
        className={cn(
          "text-3xl font-semibold uppercase tracking-tight sm:text-4xl",
          light ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className={cn("mt-4 text-base leading-relaxed", light ? "text-white/70" : "text-muted")}>
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}

"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/lib/content/site";

/**
 * Click-to-load facade: defers the heavy Google Maps iframe until the user
 * actually wants it, instead of loading it eagerly. Ideally this would show
 * a Google Static Maps snapshot behind the affordance, but that requires a
 * Maps Static API key which isn't configured in this project — see
 * SITE.geo TODO in lib/site-config.ts. The facade occupies the exact same
 * box (dimensions, border, radius) as the live iframe below.
 */
export default function MapEmbed({ className }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  if (!loaded) {
    return (
      <div className={className}>
        <button
          type="button"
          onClick={() => setLoaded(true)}
          aria-label="Load map of Arth Fitness location"
          className="flex h-full min-h-[320px] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-surface-alt text-muted transition-colors hover:bg-flame-50"
        >
          <MapPin size={28} className="text-flame-500" />
          <span className="text-sm font-medium">View map of our location</span>
        </button>
      </div>
    );
  }

  return (
    <div className={className}>
      <iframe
        title="Arth Fitness location"
        src={site.mapEmbedSrc}
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full min-h-[320px] rounded-2xl border border-border grayscale-[0.15]"
      />
    </div>
  );
}

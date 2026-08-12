"use client";

import { useEffect } from "react";
import { analytics } from "@/lib/analytics";

export default function ProductViewTracker({ category }: { category: string }) {
  useEffect(() => {
    analytics.productPageView(category);
  }, [category]);

  return null;
}

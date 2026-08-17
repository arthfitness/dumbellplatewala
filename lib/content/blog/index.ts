import type { BlogPost } from "./types";

import { post as gymEquipmentStarterGuide } from "./posts/gym-equipment-starter-guide";
import { post as rubberGymFlooringGuide } from "./posts/rubber-gym-flooring-guide";
import { post as commercialGymEquipmentSupplierDelhi } from "./posts/commercial-gym-equipment-supplier-delhi";
import { post as kettlebellBuyingGuideCommercialGyms } from "./posts/kettlebell-buying-guide-commercial-gyms";
import { post as bulkOrderGuideGymEquipmentDealers } from "./posts/bulk-order-guide-gym-equipment-dealers";
import { post as hexDumbbellBuyingGuideGymsDealers } from "./posts/hex-dumbbell-buying-guide-gyms-dealers";
import { post as weightPlateTiersGuide } from "./posts/weight-plate-tiers-guide";
import { post as exportingGymEquipmentFromIndiaBuyerGuide } from "./posts/exporting-gym-equipment-from-india-buyer-guide";
import { post as rubberVsCastIronPlatesCommercialGyms } from "./posts/rubber-vs-cast-iron-plates-commercial-gyms";
import { post as bouncerDumbbellPriceFactorsBulkBuyers } from "./posts/bouncer-dumbbell-price-factors-bulk-buyers";

/**
 * Display order on /blog. The starter guide leads deliberately — it is the
 * internal-linking hub every other post links back to, and the broadest
 * top-of-funnel entry point.
 */
export const blogPosts: BlogPost[] = [
  gymEquipmentStarterGuide,
  rubberGymFlooringGuide,
  commercialGymEquipmentSupplierDelhi,
  kettlebellBuyingGuideCommercialGyms,
  bulkOrderGuideGymEquipmentDealers,
  hexDumbbellBuyingGuideGymsDealers,
  weightPlateTiersGuide,
  exportingGymEquipmentFromIndiaBuyerGuide,
  rubberVsCastIronPlatesCommercialGyms,
  bouncerDumbbellPriceFactorsBulkBuyers,
];

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost) {
  return post.relatedSlugs
    .map((slug) => getBlogPost(slug))
    .filter((p): p is BlogPost => Boolean(p) && p!.slug !== post.slug);
}

export type { BlogPost, Block, BlogFaq } from "./types";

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

// Buyer/operator guides aimed at a broader audience than the B2B trade set above
// (home gyms, societies/RWAs, setup costs, equipment comparisons).
import { post as homeGymSetupGuideIndia } from "./posts/home-gym-setup-guide-india";
import { post as commercialGymSetupCostIndia } from "./posts/commercial-gym-setup-cost-india";
import { post as societyGymSetupGuideRwa } from "./posts/society-gym-setup-guide-rwa";
import { post as gymSetupMistakesToAvoid } from "./posts/gym-setup-mistakes-to-avoid";
import { post as adjustableVsFixedDumbbellsIndia } from "./posts/adjustable-vs-fixed-dumbbells-india";
import { post as powerRackVsHalfRackVsSmithMachine } from "./posts/power-rack-vs-half-rack-vs-smith-machine";
import { post as monsoonProofingHomeGymEquipment } from "./posts/monsoon-proofing-home-gym-equipment";

/**
 * Display order on /blog. The starter guide leads deliberately — it is the
 * internal-linking hub every other post links back to, and the broadest
 * top-of-funnel entry point.
 *
 * This array is the allow-list: a file under posts/ that is not imported and
 * listed here does not render, is not in the sitemap, and does not exist as a
 * route. Add new posts here.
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
  homeGymSetupGuideIndia,
  commercialGymSetupCostIndia,
  societyGymSetupGuideRwa,
  gymSetupMistakesToAvoid,
  adjustableVsFixedDumbbellsIndia,
  powerRackVsHalfRackVsSmithMachine,
  monsoonProofingHomeGymEquipment,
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

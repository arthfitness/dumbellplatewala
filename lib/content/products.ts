export type SpecRow = { size: string; code: string; mrp: number };

export type ProductLine = {
  name: string;
  image: string;
  rows: SpecRow[];
};

export type SpecItem = { label: string; value: string };
export type FaqItem = { question: string; answer: string };

export type ProductCategory = {
  slug: string;
  name: string;
  heroTitle: string;
  heroSubtitle: string;
  bannerLabel: string;
  intro: string;
  benefits: string[];
  features: string[];
  lines: ProductLine[];
  manufacturer: string;
  supplier: string;
  exporter: string;
  /** Spec table rows (Core Material, Coating, MOQ, etc). CONTENT NEEDED. */
  specs: SpecItem[];
  /** "How to choose the right [product]" prose, 250-350 words. CONTENT NEEDED. */
  howToChoose: string;
  /** Minimum 6 per product. CONTENT NEEDED. */
  faqs: FaqItem[];
  /** Slugs of other categories to cross-link, with contextual anchor text. */
  relatedProducts: { slug: string; anchor: string }[];
  /** YouTube video id for the drop-test/demo embed, when one exists for this category. */
  videoId?: string;
};

/** Builds an evenly-scaled weight -> price table across a size range. */
function buildRows(
  sizesKg: number[],
  codePrefix: string,
  minPrice: number,
  maxPrice: number,
): SpecRow[] {
  const min = Math.min(...sizesKg);
  const max = Math.max(...sizesKg);
  return sizesKg.map((kg) => {
    const ratio = max === min ? 1 : (kg - min) / (max - min);
    const price = Math.round((minPrice + ratio * (maxPrice - minPrice)) / 10) * 10 - 1;
    return {
      size: `${kg} kg`,
      code: `${codePrefix}-${Math.round(kg * 10)}`,
      mrp: price,
    };
  });
}

const dumbbellSizes = [2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 40, 50];
const hexSizes = [2.5, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 35, 40, 45, 50];
const plateSizes = [2.5, 5, 10, 15, 20, 25];
const bumperSizes = [5, 10, 15, 20, 25];
const kettlebellSizes = [2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 30];

export const productCategories: ProductCategory[] = [
  {
    slug: "dumbbell",
    name: "Dumbbell",
    heroTitle: "Dumbbell Manufacturer in India",
    heroSubtitle: "Durable, balanced dumbbells for home and commercial gyms",
    bannerLabel: "Dumbbell Manufacturer in India",
    intro:
      "Our Dumbbell range supports strength training for every fitness level. Each dumbbell is built with high-quality materials for long life, safe handling and a comfortable grip, trusted by gyms, trainers and home users alike.",
    benefits: [
      "Strength and muscle-building routines",
      "Free-weight and functional training",
      "Home gym and commercial gym setups",
      "Rehabilitation and light-resistance work",
    ],
    features: [
      "Ergonomic, textured grip design",
      "Anti-slip rubber/PU surface",
      "Scratch and odour-resistant coating",
      "Balanced weight distribution",
      "Wide range of weight increments",
      "Corrosion-resistant core",
    ],
    lines: [
      { name: "Grab & Fit PU Dumbbell", image: "/images/products/dumbbell/grab-and-fit-pu-dumbbell.jpg", rows: buildRows(dumbbellSizes, "GF-PU", 349, 6999) },
      { name: "Fiton Bouncer Dumbbell", image: "/images/products/dumbbell/fiton-bouncer-dumbbell.jpg", rows: buildRows(dumbbellSizes, "FT-BC", 299, 5999) },
      { name: "New Fiton+ Dumbbell", image: "/images/products/dumbbell/new-fiton-plus-dumbbell.jpg", rows: buildRows(dumbbellSizes, "FT-NP", 319, 6299) },
      { name: "Super Dumbbell", image: "/images/products/dumbbell/super-dumbbell.jpg", rows: buildRows(dumbbellSizes, "SUP-DB", 399, 7499) },
      { name: "Fiton+ Bouncer Dumbbell", image: "/images/products/dumbbell/fiton-plus-bouncer-dumbbell.jpg", rows: buildRows(dumbbellSizes, "FT-PB", 329, 6499) },
      { name: "Fiton PVC Dumbbell", image: "/images/products/dumbbell/fiton-pvc-dumbbell.jpg", rows: buildRows(dumbbellSizes, "FT-PVC", 279, 5499) },
      { name: "Fiton Fix Bar Dumbbell", image: "/images/products/dumbbell/fiton-fix-bar-dumbbell.jpg", rows: buildRows(dumbbellSizes, "FT-FB", 289, 5799) },
      { name: "Bone Shape Vinyl Dumbbell", image: "/images/products/dumbbell/bone-shape-vinyl-dumbbell.jpg", rows: buildRows(dumbbellSizes, "BN-VNL", 259, 5299) },
      { name: "Hex Shape Vinyl Dumbbell", image: "/images/products/dumbbell/hex-shape-vinyl-dumbbell.jpg", rows: buildRows(dumbbellSizes, "HX-VNL", 269, 5399) },
    ],
    manufacturer:
      "As a leading Dumbbell Manufacturer in India, Arth Fitness combines quality-tested raw material with strict in-house QA to deliver dumbbells that perform, batch after batch.",
    supplier:
      "As a Dumbbell Supplier, we serve gym chains, distributors and retailers pan-India with reliable stock availability and consistent finish quality.",
    exporter:
      "As a Dumbbell Exporter, our products meet international packaging and quality standards, making us a dependable partner for overseas buyers.",
    specs: [], // CONTENT NEEDED
    howToChoose: "", // CONTENT NEEDED
    faqs: [], // CONTENT NEEDED
    relatedProducts: [
      { slug: "hex-dumbbell", anchor: "anti-roll hex dumbbells" },
      { slug: "rubber-mat", anchor: "rubber gym flooring for free-weight areas" },
    ],
    videoId: "RliE6FMYJRU",
  },
  {
    slug: "hex-dumbbell",
    name: "Hex Dumbbell",
    heroTitle: "Hex Dumbbell Manufacturer in India",
    heroSubtitle: "Anti-roll design with a tough, solid grip",
    bannerLabel: "Hex Dumbbell Manufacturer in India",
    intro:
      "Our Hex Dumbbells are built for gyms, fitness centres, OEMs and industrial users who need equipment that won't roll away and won't wear out. The non-roll hexagonal shape and ergonomic handle make every rep safer.",
    benefits: [
      "Muscle-building and strength routines",
      "HIIT and circuit training",
      "Free-weight training zones",
      "Personal and commercial gym setups",
    ],
    features: [
      "Fixed-weight solid iron construction",
      "Hexagonal shape prevents rolling",
      "Rubber-coated heads reduce noise and protect floors",
      "Textured, ergonomic handle",
      "Wide range of weight options",
      "Low-maintenance finish",
    ],
    lines: [
      { name: "Rubber Hex Dumbbell", image: "/images/products/hex-dumbbell/rubber-hex-dumbbell.jpg", rows: buildRows(hexSizes, "HEX", 399, 7999) },
    ],
    manufacturer:
      "As a Hex Dumbbell Manufacturer, we use quality-tested materials and precision casting to deliver a consistent, anti-roll profile across every weight.",
    supplier:
      "As a Hex Dumbbell Supplier, we support bulk orders for gym chains and distributors with dependable turnaround times.",
    exporter:
      "As a Hex Dumbbell Exporter, our hex range is packed and finished to international B2B standards for global buyers.",
    specs: [], // CONTENT NEEDED
    howToChoose: "", // CONTENT NEEDED
    faqs: [], // CONTENT NEEDED
    relatedProducts: [
      { slug: "dumbbell", anchor: "round rubber-coated dumbbells" },
      { slug: "weight-plate", anchor: "Olympic weight plates" },
    ],
    videoId: "RliE6FMYJRU",
  },
  {
    slug: "weight-plate",
    name: "Weight Plate",
    heroTitle: "Weight Plate Manufacturer in India",
    heroSubtitle: "Strong, safe and built to last through every heavy lift",
    bannerLabel: "Weight Plate Manufacturer in India",
    intro:
      "Our Weight Plates are strong, safe and built to last, giving lifters balanced handling and standard gym-bar compatibility. Built for gyms, OEM suppliers and industrial buyers.",
    benefits: [
      "Bench press and squat training",
      "CrossFit and functional workouts",
      "Bodybuilding programmes",
      "Personal and commercial gyms, training centres",
    ],
    features: [
      "Solid cast-iron construction",
      "Multiple weight options",
      "Accurate weight calibration",
      "Wide grip holes for easy handling",
      "Rust-resistant coating",
      "Standard barbell and machine compatible",
    ],
    lines: [
      { name: "Grab & Fit Weight Plate", image: "/images/products/weight-plate/grab-and-fit-weight-plate.jpg", rows: buildRows(plateSizes, "GF-WP", 499, 4999) },
      { name: "Fiton+ Weight Plate", image: "/images/products/weight-plate/fiton-plus-weight-plate.jpg", rows: buildRows(plateSizes, "FT-WP", 399, 3999) },
      { name: "CI Casting Plate", image: "/images/products/weight-plate/ci-casting-plate.jpg", rows: buildRows(plateSizes, "CI-WP", 399, 3999) },
      { name: "Bumper Plate", image: "/images/products/weight-plate/bumper-plate.jpg", rows: buildRows(bumperSizes, "BMP", 699, 4499) },
    ],
    manufacturer:
      "Trusted by businesses nationwide, our Weight Plate manufacturing meets international standards for durability, precision and consistent quality.",
    supplier:
      "As a Weight Plate Supplier, we power up commercial gyms and wholesalers with competitive bulk pricing.",
    exporter:
      "As a Weight Plate Exporter, we offer cast iron, steel and rubber options that meet international standards for dealers and distributors.",
    specs: [], // CONTENT NEEDED
    howToChoose: "", // CONTENT NEEDED
    faqs: [], // CONTENT NEEDED
    relatedProducts: [
      { slug: "kettlebell", anchor: "kettlebells for functional training" },
      { slug: "dumbbell", anchor: "free-weight dumbbells" },
    ],
  },
  {
    slug: "rubber-mat",
    name: "Rubber Mat",
    heroTitle: "Rubber Mat Manufacturer in India",
    heroSubtitle: "Non-slip flooring built for tough gym environments",
    bannerLabel: "Rubber Mat Manufacturer in India",
    intro:
      "Our Rubber Mats provide a strong and safe flooring solution for gyms, fitness spaces and industrial areas, protecting floors and equipment across high-impact zones.",
    benefits: [
      "Free-weight and cardio zones",
      "Home gym flooring",
      "Commercial fitness centres",
      "CrossFit areas and powerlifting platforms",
    ],
    features: [
      "High-quality rubber construction",
      "Shock absorption",
      "Easy to clean and install",
      "Multiple size and thickness options",
      "Noise reduction",
      "Protects flooring and equipment",
    ],
    lines: [
      { name: "Simple Rubber Floor Gym Mat", image: "/images/products/rubber-mat/simple-rubber-floor-gym-mat.jpg", rows: [
        { size: "10mm", code: "FSM10MM", mrp: 359 },
        { size: "20mm", code: "FSM20MM", mrp: 499 },
      ] },
      { name: "Interlocking Rubber Floor Gym Mat", image: "/images/products/rubber-mat/interlocking-rubber-floor-gym-mat.jpg", rows: [
        { size: "10mm", code: "ILM10MM", mrp: 379 },
        { size: "20mm", code: "ILM20MM", mrp: 519 },
      ] },
    ],
    manufacturer:
      "As a Rubber Mat Manufacturer in India, we hold ourselves to strict quality standards while offering customisation on size and thickness.",
    supplier:
      "As a Rubber Mat Supplier, we serve gyms, industrial sites and dealers with reliable stock and fast dispatch.",
    exporter:
      "As a Rubber Mat Exporter, our flooring solutions are built to perform across diverse international climates and applications.",
    specs: [], // CONTENT NEEDED
    howToChoose: "", // CONTENT NEEDED
    faqs: [], // CONTENT NEEDED
    relatedProducts: [
      { slug: "weight-plate", anchor: "Olympic weight plates" },
      { slug: "dumbbell", anchor: "free-weight dumbbells" },
    ],
  },
  {
    slug: "kettlebell",
    name: "Kettlebell",
    heroTitle: "Kettlebell Manufacturer in India",
    heroSubtitle: "Bold colours, solid grip, heavy-duty performance",
    bannerLabel: "Kettlebell Supplier in India",
    intro:
      "Our Kettlebells train the entire body, boosting endurance, improving flexibility and supporting balanced muscle development, suited to commercial gyms and home training alike.",
    benefits: [
      "Full-body strength and conditioning",
      "Group classes and personal training",
      "Grip strength and posture improvement",
      "Gyms, studios and home use",
    ],
    features: [
      "Cast-iron construction for durability",
      "Powder-coated, non-slip finish",
      "Multiple weight options",
      "Flat base for stable set-down",
    ],
    lines: [
      { name: "Vinyl Kettlebell (Black Grip)", image: "/images/products/kettlebell/vinyl-kettlebell-black-grip.jpg", rows: buildRows(kettlebellSizes, "KBP-H", 399, 5999) },
    ],
    manufacturer:
      "As a Kettlebell Manufacturer, we hold our premium-quality products to strict, consistent QA across every batch.",
    supplier:
      "As a Kettlebell Supplier, we serve gyms, trainers and wholesale buyers with dependable availability.",
    exporter:
      "As a Kettlebell Exporter, our range is finished to international quality standards for global partners.",
    specs: [], // CONTENT NEEDED
    howToChoose: "", // CONTENT NEEDED
    faqs: [], // CONTENT NEEDED
    relatedProducts: [
      { slug: "dumbbell", anchor: "free-weight dumbbells" },
      { slug: "rubber-mat", anchor: "rubber gym flooring" },
    ],
  },
];

export function getProductCategory(slug: string) {
  return productCategories.find((c) => c.slug === slug);
}

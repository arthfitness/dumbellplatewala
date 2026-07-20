import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = join(__dirname, "..", "public");

const PALETTE = {
  ink: "#12141a",
  inkSoft: "#1d2029",
  flame500: "#ff5a1f",
  flame600: "#ec4310",
  flame700: "#c53309",
  surfaceAlt: "#f4f5f8",
  white: "#ffffff",
};

function icon(kind, color = PALETTE.white, opacity = 0.9) {
  switch (kind) {
    case "dumbbell":
      return `<g stroke="${color}" stroke-opacity="${opacity}" stroke-width="10" stroke-linecap="round" fill="none">
        <line x1="70" y1="150" x2="230" y2="150" />
        <circle cx="55" cy="150" r="34" fill="${color}" fill-opacity="${opacity}" stroke="none" />
        <circle cx="245" cy="150" r="34" fill="${color}" fill-opacity="${opacity}" stroke="none" />
        <circle cx="55" cy="150" r="16" fill="${PALETTE.ink}" stroke="none" />
        <circle cx="245" cy="150" r="16" fill="${PALETTE.ink}" stroke="none" />
      </g>`;
    case "hex":
      return `<g fill="${color}" fill-opacity="${opacity}">
        <polygon points="150,90 205,120 205,180 150,210 95,180 95,120" />
        <circle cx="150" cy="150" r="20" fill="${PALETTE.ink}" />
      </g>`;
    case "plate":
      return `<g fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="12">
        <circle cx="150" cy="150" r="70" />
        <circle cx="150" cy="150" r="18" fill="${color}" fill-opacity="${opacity}" stroke="none" />
      </g>`;
    case "mat":
      return `<g stroke="${color}" stroke-opacity="${opacity}" stroke-width="8" fill="none">
        <rect x="70" y="100" width="160" height="100" rx="10" />
        <line x1="103" y1="100" x2="103" y2="200" />
        <line x1="136" y1="100" x2="136" y2="200" />
        <line x1="169" y1="100" x2="169" y2="200" />
        <line x1="202" y1="100" x2="202" y2="200" />
      </g>`;
    case "kettlebell":
      return `<g fill="none" stroke="${color}" stroke-opacity="${opacity}" stroke-width="10" stroke-linecap="round">
        <path d="M120 110 a30 34 0 0 1 60 0" />
        <circle cx="150" cy="175" r="55" fill="${color}" fill-opacity="${opacity}" stroke="none" />
      </g>`;
    case "brand":
      return `<g fill="${color}" fill-opacity="${opacity}">
        <circle cx="150" cy="150" r="46" />
        <text x="150" y="160" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="${PALETTE.ink}" text-anchor="middle">A</text>
      </g>`;
    default:
      return `<circle cx="150" cy="150" r="60" fill="${color}" fill-opacity="${opacity}" />`;
  }
}

function tile({ label, kind, width = 600, height = 600, dark = true, id }) {
  const bg1 = dark ? PALETTE.ink : PALETTE.surfaceAlt;
  const bg2 = dark ? PALETTE.inkSoft : PALETTE.white;
  const iconColor = dark ? PALETTE.flame500 : PALETTE.flame600;
  const textColor = dark ? "rgba(255,255,255,0.55)" : "rgba(18,20,26,0.55)";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${label} placeholder">
  <defs>
    <linearGradient id="grad-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}" />
      <stop offset="100%" stop-color="${bg2}" />
    </linearGradient>
    <pattern id="stripes-${id}" width="24" height="24" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <rect width="24" height="24" fill="transparent" />
      <line x1="0" y1="0" x2="0" y2="24" stroke="${dark ? PALETTE.white : PALETTE.ink}" stroke-opacity="0.03" stroke-width="10" />
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#grad-${id})" />
  <rect width="${width}" height="${height}" fill="url(#stripes-${id})" />
  <g transform="translate(${width / 2 - 150}, ${height / 2 - 150 - 20})">
    ${icon(kind, iconColor)}
  </g>
  <text x="50%" y="${height - 34}" font-family="Arial, sans-serif" font-size="20" font-weight="600" letter-spacing="1" fill="${textColor}" text-anchor="middle">${label.toUpperCase()}</text>
</svg>`;
}

function write(relPath, svg) {
  const full = join(publicDir, relPath);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, svg, "utf8");
}

let counter = 0;
function make(relPath, label, kind, opts = {}) {
  counter += 1;
  write(relPath, tile({ label, kind, id: counter, ...opts }));
}

// Hero slides (wide banners)
make("images/hero/hex-dumbbell.svg", "Hex Dumbbell", "hex", { width: 900, height: 700 });
make("images/hero/weight-plate.svg", "Weight Plate", "plate", { width: 900, height: 700 });
make("images/hero/kettlebell.svg", "Kettlebell", "kettlebell", { width: 900, height: 700 });

// Homepage showcase grid
make("images/showcase/hex-dumbbell.svg", "Hex Dumbbell", "hex");
make("images/showcase/kettlebell.svg", "Kettlebell", "kettlebell");
make("images/showcase/weight-plate.svg", "Weight Plate", "plate");
make("images/showcase/rubber-mat.svg", "Rubber Mat", "mat");

// Featured products
make("images/featured/dumbbell.svg", "Dumbbell", "dumbbell");
make("images/featured/hex-dumbbell.svg", "Hex Dumbbell", "hex");
make("images/featured/weight-plate.svg", "Weight Plate", "plate");
make("images/featured/rubber-mat.svg", "Rubber Mat", "mat");

// Brand logos (light tiles)
for (let i = 1; i <= 4; i++) {
  make(`images/brands/brand-${i}.svg`, `Brand ${i}`, "brand", { dark: false, width: 240, height: 120 });
}

// Product line images
const dumbbellLines = [
  ["grab-fit-pu", "Grab & Fit PU"],
  ["fiton-bouncer", "Fiton Bouncer"],
  ["new-fiton-plus", "New Fiton+"],
  ["super-dumbbell", "Super Dumbbell"],
  ["fiton-plus-bouncer", "Fiton+ Bouncer"],
  ["fiton-pvc", "Fiton PVC"],
  ["fiton-fix-bar", "Fiton Fix Bar"],
  ["bone-vinyl", "Bone Vinyl"],
  ["hex-vinyl", "Hex Vinyl"],
];
for (const [slug, label] of dumbbellLines) {
  make(`images/products/dumbbell/${slug}.svg`, label, "dumbbell");
}

make("images/products/hex-dumbbell/rubber-hex.svg", "Rubber Hex", "hex");

const plateLines = [
  ["grab-fit", "Grab & Fit Plate"],
  ["fiton-plus", "Fiton+ Plate"],
  ["ci-casting", "CI Casting Plate"],
  ["bumper", "Bumper Plate"],
];
for (const [slug, label] of plateLines) {
  make(`images/products/weight-plate/${slug}.svg`, label, "plate");
}

make("images/products/rubber-mat/simple.svg", "Simple Mat", "mat");
make("images/products/rubber-mat/interlocking.svg", "Interlocking Mat", "mat");

make("images/products/kettlebell/vinyl-black-grip.svg", "Vinyl Kettlebell", "kettlebell");

// About page
make("images/about/mission.svg", "Fiton PVC Dumbbell", "dumbbell");
make("images/about/vision.svg", "Super Dumbbell", "dumbbell");
for (let i = 1; i <= 4; i++) {
  make(`images/about/certificate-${i}.svg`, `Certificate ${i}`, "brand", { dark: false, width: 300, height: 220 });
}

// Contact page
make("images/contact/vinyl-kettlebell.svg", "Vinyl Kettlebell", "kettlebell");

console.log(`Generated ${counter} placeholder assets.`);

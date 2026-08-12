import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getProductCategory, productCategories } from "@/lib/content/products";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateImageMetadata() {
  return productCategories.map((c) => ({ id: c.slug }));
}

async function toDataUri(publicPath: string): Promise<string | null> {
  try {
    const filePath = path.join(process.cwd(), "public", publicPath);
    const buffer = await readFile(filePath);
    const ext = path.extname(publicPath).slice(1).toLowerCase();
    const mime = ext === "png" ? "image/png" : ext === "svg" ? "image/svg+xml" : "image/jpeg";
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getProductCategory(slug);
  const productImage = category ? await toDataUri(category.lines[0].image) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#12141c",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "80px",
            width: productImage ? "58%" : "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 64,
              height: 8,
              background: "#f2632c",
              borderRadius: 4,
              marginBottom: 28,
            }}
          />
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 3, color: "#f2632c", textTransform: "uppercase", fontWeight: 700 }}>
            Arth Fitness
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.08,
              marginTop: 18,
              textTransform: "uppercase",
            }}
          >
            {category ? category.name : "Fitness Equipment"}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#c8c9d1", marginTop: 24 }}>
            Manufacturer since 1984
          </div>
        </div>
        {productImage && (
          <div
            style={{
              display: "flex",
              width: "42%",
              alignItems: "center",
              justifyContent: "center",
              background: "#1c1f2b",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={productImage} alt="" width={420} height={420} style={{ objectFit: "contain" }} />
          </div>
        )}
      </div>
    ),
    { ...size },
  );
}

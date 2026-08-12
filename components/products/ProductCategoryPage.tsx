import type { ProductCategory } from "@/lib/content/products";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { productGroupSchema } from "@/lib/schema/builders";
import { SITE } from "@/lib/site-config";
import ProductHero from "./ProductHero";
import BenefitsFeatures from "./BenefitsFeatures";
import ProductSpecTable from "./ProductSpecTable";
import ManufacturerSupplierExporter from "./ManufacturerSupplierExporter";
import SpecificationsTable from "./SpecificationsTable";
import HowToChoose from "./HowToChoose";
import CompareRange from "./CompareRange";
import ProductVideo from "./ProductVideo";
import BulkOrdersCta from "./BulkOrdersCta";
import ProductFaqs from "./ProductFaqs";
import RelatedEquipment from "./RelatedEquipment";
import ProductViewTracker from "./ProductViewTracker";

export default function ProductCategoryPage({ category }: { category: ProductCategory }) {
  const variants = category.lines.flatMap((line) =>
    line.rows.map((row) => {
      const isWeight = /kg$/i.test(row.size.trim());
      return {
        name: `${line.name} ${row.size}`,
        sku: row.code,
        ...(isWeight ? { weightKg: parseFloat(row.size) } : {}),
        price: row.mrp,
        url: `${SITE.domain}/products/${category.slug}#${line.name.toLowerCase().replace(/\s+/g, "-")}`,
        image: `${SITE.domain}${line.image}`,
      };
    }),
  );

  return (
    <>
      <JsonLd
        data={productGroupSchema({
          name: category.name,
          description: category.intro,
          brand: SITE.name,
          image: `${SITE.domain}${category.lines[0].image}`,
          variants,
        })}
      />
      <ProductViewTracker category={category.slug} />
      <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: category.name }]} />
      <ProductHero category={category} />
      <ProductSpecTable category={category} />
      <BenefitsFeatures category={category} />
      <SpecificationsTable category={category} />
      <HowToChoose category={category} />
      <CompareRange category={category} />
      <ProductVideo category={category} />
      <ManufacturerSupplierExporter category={category} />
      <BulkOrdersCta category={category} />
      <ProductFaqs category={category} />
      <RelatedEquipment category={category} />
    </>
  );
}

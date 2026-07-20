import type { ProductCategory } from "@/lib/content/products";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import ProductHero from "./ProductHero";
import BenefitsFeatures from "./BenefitsFeatures";
import ProductSpecTable from "./ProductSpecTable";
import ManufacturerSupplierExporter from "./ManufacturerSupplierExporter";
import CtaBanner from "@/components/shared/CtaBanner";

export default function ProductCategoryPage({ category }: { category: ProductCategory }) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Products", href: "/products/dumbbell" }, { label: category.name }]} />
      <ProductHero category={category} />
      <ProductSpecTable category={category} />
      <BenefitsFeatures category={category} />
      <ManufacturerSupplierExporter category={category} />
      <CtaBanner
        title={`Looking to buy ${category.name} in bulk?`}
        description="We supply gyms, dealers, distributors and exporters with consistent quality and pan-India delivery."
      />
    </>
  );
}

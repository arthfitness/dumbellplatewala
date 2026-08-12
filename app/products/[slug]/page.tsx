import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductCategory, productCategories } from "@/lib/content/products";
import ProductCategoryPage from "@/components/products/ProductCategoryPage";

export function generateStaticParams() {
  return productCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getProductCategory(slug);
  if (!category) return {};
  const url = `/products/${category.slug}`;
  return {
    title: category.heroTitle,
    description: category.intro,
    alternates: { canonical: url },
    openGraph: {
      title: category.heroTitle,
      description: category.intro,
      url,
    },
    twitter: { title: category.heroTitle, description: category.intro },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getProductCategory(slug);
  if (!category) notFound();
  return <ProductCategoryPage category={category} />;
}

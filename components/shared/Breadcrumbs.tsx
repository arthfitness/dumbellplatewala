import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema } from "@/lib/schema/builders";

export default function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const schema = breadcrumbSchema([
    { name: "Home", href: "/" },
    ...items.map((item) => ({ name: item.label, href: item.href })),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="border-b border-border bg-surface-alt">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-sm text-muted sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-1 hover:text-flame-600">
            <Home size={14} />
            Home
          </Link>
          {items.map((item, i) => (
            <span key={item.label} className="flex items-center gap-2">
              <ChevronRight size={14} className="text-border" />
              {item.href && i !== items.length - 1 ? (
                <Link href={item.href} className="hover:text-flame-600">
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-ink">{item.label}</span>
              )}
            </span>
          ))}
        </div>
      </nav>
    </>
  );
}

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getCategorySummary } from "@/lib/catalog";
import ProductCatalogShell from "@/app/components/ProductCatalogShell";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await getCategorySummary(slug);
  if (!data) {
    return { title: "Category" };
  }
  return {
    title: data.name,
    description: `Browse ${data.name} — sustainable packaging from verified programs.`,
  };
}

function CatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-8 lg:pt-32">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-[#e8dfd8]" />
      <div className="mt-6 h-10 w-2/3 max-w-md animate-pulse rounded-lg bg-[#e8dfd8]" />
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-black/[0.06] bg-white/80 p-4"
          >
            <div className="mb-4 aspect-[4/3] rounded-xl bg-[#ede5df]" />
            <div className="h-3 w-1/3 rounded bg-[#e8dfd8]" />
            <div className="mt-2 h-4 w-full rounded bg-[#e8dfd8]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function CategoryProductsPage({ params }) {
  const { slug } = await params;
  const data = await getCategorySummary(slug);

  if (!data) {
    notFound();
  }

  return (
    <Suspense fallback={<CatalogFallback />}>
      <ProductCatalogShell slug={slug} categoryName={data.name} />
    </Suspense>
  );
}

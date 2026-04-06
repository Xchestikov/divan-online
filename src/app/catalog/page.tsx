import type { Metadata } from "next";

import { CatalogPageClient } from "@/components/catalog/catalog-page-client";
import { PRODUCTS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Каталог диванов и мебели",
  description:
    "Каталог с фильтрами по цене, размеру, цвету, материалу, типу дивана, наличию и механизму трансформации.",
};

interface CatalogPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function CatalogPage({ searchParams }: CatalogPageProps) {
  const params = await searchParams;

  return (
    <CatalogPageClient
      products={PRODUCTS}
      initialFilters={{
        q: typeof params.q === "string" ? params.q : "",
        category: typeof params.category === "string" ? params.category : "",
        sofaType: typeof params.sofaType === "string" ? params.sofaType : "",
        color: typeof params.color === "string" ? params.color : "",
        material: typeof params.material === "string" ? params.material : "",
        mechanism: typeof params.mechanism === "string" ? params.mechanism : "",
        minPrice: typeof params.minPrice === "string" ? params.minPrice : "",
        maxPrice: typeof params.maxPrice === "string" ? params.maxPrice : "",
        inStockOnly: params.inStockOnly === "1",
      }}
    />
  );
}

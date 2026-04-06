"use client";

import { useMemo, useState } from "react";

import { CatalogFilterState, CatalogFilters } from "@/components/catalog/catalog-filters";
import { ProductCard } from "@/components/ui/product-card";
import { formatPrice } from "@/lib/format";
import { Product } from "@/lib/types";

import styles from "./catalog-page-client.module.css";

interface CatalogPageClientProps {
  products: Product[];
  initialFilters: Partial<CatalogFilterState> & { q?: string };
}

function uniqueValues(values: string[]) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b, "ru"));
}

export function CatalogPageClient({ products, initialFilters }: CatalogPageClientProps) {
  const [filters, setFilters] = useState<CatalogFilterState>({
    category: initialFilters.category ?? "",
    sofaType: initialFilters.sofaType ?? "",
    color: initialFilters.color ?? "",
    material: initialFilters.material ?? "",
    mechanism: initialFilters.mechanism ?? "",
    inStockOnly: initialFilters.inStockOnly ?? false,
    minPrice: initialFilters.minPrice ?? "",
    maxPrice: initialFilters.maxPrice ?? "",
  });

  const query = (initialFilters.q ?? "").trim().toLowerCase();

  const options = useMemo(() => {
    const categories = uniqueValues(products.map((item) => item.category));
    const sofaTypes = uniqueValues(
      products.flatMap((item) => (item.sofaType === undefined ? [] : [item.sofaType])),
    );
    const colors = uniqueValues(products.flatMap((item) => item.colors));
    const materials = uniqueValues(products.flatMap((item) => item.materials));
    const mechanisms = uniqueValues(products.map((item) => item.mechanism));

    return { categories, sofaTypes, colors, materials, mechanisms };
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query);

      const matchesCategory = filters.category.length === 0 || product.category === filters.category;
      const matchesType = filters.sofaType.length === 0 || product.sofaType === filters.sofaType;
      const matchesColor = filters.color.length === 0 || product.colors.includes(filters.color);
      const matchesMaterial =
        filters.material.length === 0 || product.materials.includes(filters.material);
      const matchesMechanism =
        filters.mechanism.length === 0 || product.mechanism === filters.mechanism;
      const matchesStock = filters.inStockOnly === false || product.inStock;

      const minPrice = Number(filters.minPrice);
      const maxPrice = Number(filters.maxPrice);

      const matchesMin = Number.isNaN(minPrice) || minPrice === 0 || product.price >= minPrice;
      const matchesMax = Number.isNaN(maxPrice) || maxPrice === 0 || product.price <= maxPrice;

      return (
        matchesQuery &&
        matchesCategory &&
        matchesType &&
        matchesColor &&
        matchesMaterial &&
        matchesMechanism &&
        matchesStock &&
        matchesMin &&
        matchesMax
      );
    });
  }, [products, filters, query]);

  const minCatalogPrice = Math.min(...products.map((product) => product.price));
  const maxCatalogPrice = Math.max(...products.map((product) => product.price));

  return (
    <div className={styles.page}>
      <aside>
        <CatalogFilters
          values={filters}
          onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
          categories={options.categories}
          sofaTypes={options.sofaTypes}
          colors={options.colors}
          materials={options.materials}
          mechanisms={options.mechanisms}
        />
      </aside>

      <section className={styles.content}>
        <div className={styles.head}>
          <div>
            <h1>Каталог</h1>
            <p>
              Найдено товаров: <strong>{filtered.length}</strong>
            </p>
          </div>
          <p>
            Диапазон цен: от {formatPrice(minCatalogPrice)} ₽ до {formatPrice(maxCatalogPrice)} ₽
          </p>
        </div>

        {filtered.length === 0 ? <p>По заданным фильтрам товары не найдены.</p> : null}

        <div className="grid-products">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

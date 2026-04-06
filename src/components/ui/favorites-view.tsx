"use client";

import Link from "next/link";

import { useShop } from "@/components/providers/shop-provider";
import { ProductCard } from "@/components/ui/product-card";
import { PRODUCTS } from "@/lib/data";

import styles from "./favorites-view.module.css";

export function FavoritesView() {
  const { favorites } = useShop();

  const products = PRODUCTS.filter((item) => favorites.includes(item.id));

  return (
    <section className="section">
      <h1 className={styles.title}>Избранные товары</h1>

      {products.length === 0 ? (
        <div className={styles.empty}>
          <p>Пока нет избранных товаров.</p>
          <Link href="/catalog" className="btn">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="grid-products">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

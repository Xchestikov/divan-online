"use client";

import Image from "next/image";
import Link from "next/link";

import { useShop } from "@/components/providers/shop-provider";
import { formatPrice } from "@/lib/format";
import { Product } from "@/lib/types";

import styles from "./product-card.module.css";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isFavorite, toggleFavorite } = useShop();
  const favorite = isFavorite(product.id);

  return (
    <article className={styles.card}>
      <Link href={`/product/${product.slug}`} className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={product.name}
          width={460}
          height={300}
          className={styles.image}
        />
        <div className={styles.badges}>
          {product.isHit ? <span>Хит</span> : null}
          {product.isSale ? <span>Скидка</span> : null}
        </div>
      </Link>

      <div className={styles.content}>
        <p className={styles.category}>{product.category}</p>
        <Link href={`/product/${product.slug}`} className={styles.title}>
          {product.name}
        </Link>

        <p className={styles.text}>{product.shortDescription}</p>

        <p className={styles.price}>
          {formatPrice(product.price)} ₽
          {product.oldPrice ? <span>{formatPrice(product.oldPrice)} ₽</span> : null}
        </p>

        <div className={styles.meta}>
          <span>{product.size}</span>
          <span>{product.inStock ? "В наличии" : "Под заказ"}</span>
        </div>

        <div className={styles.actions}>
          <button type="button" onClick={() => addToCart(product.id, 1)}>
            В корзину
          </button>
          <button
            type="button"
            className={favorite ? styles.favoriteActive : ""}
            onClick={() => toggleFavorite(product.id)}
          >
            {favorite ? "В избранном" : "В избранное"}
          </button>
        </div>
      </div>
    </article>
  );
}

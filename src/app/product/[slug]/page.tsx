import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductActions } from "@/components/product/product-actions";
import { ProductCard } from "@/components/ui/product-card";
import { PRODUCTS, getProductBySlug } from "@/lib/data";
import { formatPrice } from "@/lib/format";

import styles from "./page.module.css";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (product === undefined) {
    return {
      title: "Товар не найден",
      description: "Запрошенный товар не найден",
    };
  }

  return {
    title: product.name + " | divan-online",
    description: product.shortDescription,
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (product === undefined) {
    notFound();
  }

  const similar = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category,
  ).slice(0, 4);

  return (
    <div className={styles.page}>
      <section className={"section " + styles.top}>
        <div className={styles.gallery}>
          <Image
            src={product.gallery[0]}
            alt={product.name}
            width={800}
            height={500}
            className={styles.mainImage}
          />
          <div className={styles.thumbs}>
            {product.gallery.map((image, index) => (
              <Image
                key={image + String(index)}
                src={image}
                alt={product.name + " фото " + String(index + 1)}
                width={220}
                height={140}
              />
            ))}
          </div>
        </div>

        <div className={styles.info}>
          <div>
            <p className="pill">{product.category}</p>
            <h1>{product.name}</h1>
            <p className={styles.price}>
              {formatPrice(product.price)} ₽
              {product.oldPrice ? <span>{formatPrice(product.oldPrice)} ₽</span> : null}
            </p>
            <p className={styles.stock}>{product.inStock ? "В наличии" : "Под заказ"}</p>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.meta}>
            <p>
              Рейтинг: {product.rating} ({product.reviewsCount} отзывов)
            </p>
            <p>Механизм: {product.mechanism}</p>
            <p>Размер: {product.size}</p>
          </div>

          <ProductActions product={product} />
        </div>
      </section>

      <section className="section">
        <h2>Характеристики</h2>
        <dl className={styles.specs}>
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className={styles.sectionHead}>
          <h2>Отзывы</h2>
          <Link href="#">Оставить отзыв</Link>
        </div>
        <div className="grid-2">
          <article className={styles.reviewCard}>
            <strong>Алексей, Москва</strong>
            <p>Понравилась ткань и глубина посадки. Доставили без задержек.</p>
          </article>
          <article className={styles.reviewCard}>
            <strong>Екатерина, Самара</strong>
            <p>Брали для ежедневного сна, механизм раскладывается очень плавно.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Похожие товары</h2>
        <div className="grid-products">
          {similar.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";

import { LeadForm } from "@/components/forms/lead-form";
import { ProductCard } from "@/components/ui/product-card";
import { PromoTimer } from "@/components/ui/promo-timer";
import {
  ADVANTAGES,
  COMPANY_SEO_TEXT,
  MAIN_CATEGORIES,
  PROMOTIONS,
  REVIEWS,
  getFeaturedProducts,
} from "@/lib/data";

import styles from "./page.module.css";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const mainPromotion = PROMOTIONS[0];

  return (
    <div className={styles.page}>
      <section className={"section " + styles.hero}>
        <div className={styles.heroContent}>
          <span className="pill">Новая коллекция 2026</span>
          <h1 className="hero-title">Современные диваны для жизни, отдыха и сна</h1>
          <p>
            Большой каталог диванов и мебели: прямые, угловые, модульные и П-образные модели.
            Подбор под интерьер и быстрая доставка.
          </p>

          <div className={styles.heroActions}>
            <Link href="/catalog" className="btn">
              Перейти в каталог
            </Link>
            <Link href="#sale" className="btn-light">
              Смотреть акции
            </Link>
          </div>
        </div>

        <div className={styles.heroPromo}>
          <h2>{mainPromotion.title}</h2>
          <p>{mainPromotion.text}</p>
          <PromoTimer expiresAt={mainPromotion.expiresAt} />
        </div>
      </section>

      <section className="section">
        <h2>Категории</h2>
        <div className={styles.categories}>
          {MAIN_CATEGORIES.map((category) => (
            <Link key={category} href={"/catalog?category=" + encodeURIComponent(category)}>
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className={styles.sectionHead}>
          <h2>Популярные товары</h2>
          <Link href="/catalog">Смотреть весь каталог</Link>
        </div>
        <div className="grid-products">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section id="sale" className="section">
        <h2>Акции</h2>
        <div className="grid-2">
          {PROMOTIONS.map((promotion) => (
            <article key={promotion.id} className={styles.saleCard}>
              <h3>{promotion.title}</h3>
              <p>{promotion.text}</p>
              <PromoTimer expiresAt={promotion.expiresAt} />
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Почему выбирают нас</h2>
        <div className="grid-2">
          {ADVANTAGES.map((advantage) => (
            <article key={advantage.title} className={styles.advantage}>
              <h3>{advantage.title}</h3>
              <p>{advantage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="grid-3">
          {REVIEWS.map((review) => (
            <article key={review.id} className={styles.review}>
              <p>{"★".repeat(review.rating)}</p>
              <blockquote>{review.text}</blockquote>
              <footer>
                {review.name}, {review.city}
              </footer>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className={styles.sectionHead}>
          <h2>Фото от клиентов</h2>
          <Link href="/blog">Смотреть больше в блоге</Link>
        </div>
        <div className={styles.photos}>
          {["/images/sofa-2.svg", "/images/sofa-5.svg", "/images/living-1.svg"].map((image) => (
            <Image key={image} src={image} alt="Фото интерьера клиента" width={420} height={280} />
          ))}
        </div>
      </section>

      <section className={styles.chatBar}>
        <div>
          <h2>Онлайн-чат с консультантом</h2>
          <p>Ответим по наличию, подбору ткани и срокам доставки в течение 5 минут.</p>
        </div>
        <button className="btn" type="button">
          Открыть чат
        </button>
      </section>

      <section className="section grid-2">
        <LeadForm variant="quick" title="Быстрая заявка" />
        <LeadForm variant="quiz" title="Подбор дивана (квиз)" />
      </section>

      <section className="section">
        <h2>SEO-текст</h2>
        <p className={styles.seoText}>{COMPANY_SEO_TEXT}</p>
      </section>
    </div>
  );
}

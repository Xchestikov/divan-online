import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { LeadForm } from "@/components/forms/lead-form";
import { ProductCard } from "@/components/ui/product-card";
import { BLOG_POSTS, getBlogBySlug, getProductsByIds } from "@/lib/data";
import { formatDate } from "@/lib/format";

import styles from "./page.module.css";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (article === undefined) {
    return {
      title: "Статья не найдена",
      description: "Запрошенная статья не найдена",
    };
  }

  return {
    title: article.title + " | Блог divan-online",
    description: article.excerpt,
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getBlogBySlug(slug);

  if (article === undefined) {
    notFound();
  }

  const relatedProducts = getProductsByIds(article.relatedProductSlugs);

  return (
    <article className={styles.page}>
      <section className={"section " + styles.hero}>
        <Image src={article.image} alt={article.title} width={980} height={420} />
        <div>
          <p>
            {formatDate(article.publishedAt)} · {article.readTime}
          </p>
          <h1>{article.title}</h1>
          <p>{article.excerpt}</p>
        </div>
      </section>

      <section className="section">
        <div className={styles.content}>
          {article.sections.map((section) =>
            section.level === 2 ? (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                <p>{section.content}</p>
              </div>
            ) : (
              <div key={section.heading}>
                <h3>{section.heading}</h3>
                <p>{section.content}</p>
              </div>
            ),
          )}
        </div>
      </section>

      <section className="section">
        <h2>Товары по теме</h2>
        <div className="grid-products">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="section">
        <LeadForm variant="quick" title="Получить консультацию по подбору" />
      </section>
    </article>
  );
}

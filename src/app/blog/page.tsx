import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { BLOG_POSTS } from "@/lib/data";
import { formatDate } from "@/lib/format";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Блог",
  description: "Статьи о выборе диванов, материалов и решений для разных квартир.",
};

export default function BlogPage() {
  return (
    <section className="section">
      <h1 className={styles.title}>Блог</h1>
      <div className={styles.list}>
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className={styles.card}>
            <Image src={post.image} alt={post.title} width={420} height={240} />
            <div className={styles.content}>
              <p>
                {formatDate(post.publishedAt)} · {post.readTime}
              </p>
              <h2>
                <Link href={"/blog/" + post.slug}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <Link href={"/blog/" + post.slug}>Читать статью</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

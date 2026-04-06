import { MetadataRoute } from "next";

import { BLOG_POSTS, PRODUCTS, SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/catalog", "/cart", "/favorites", "/checkout", "/account", "/blog", "/admin"].map(
    (path) => ({
      url: SITE_URL + path,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    }),
  );

  const products = PRODUCTS.map((product) => ({
    url: SITE_URL + "/product/" + product.slug,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const posts = BLOG_POSTS.map((post) => ({
    url: SITE_URL + "/blog/" + post.slug,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.65,
  }));

  return [...staticPages, ...products, ...posts];
}

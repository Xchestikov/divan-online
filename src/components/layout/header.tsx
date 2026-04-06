"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

import { NAV_LINKS } from "@/lib/data";
import { useShop } from "@/components/providers/shop-provider";

import styles from "./header.module.css";

export function Header() {
  const router = useRouter();
  const { cartCount, favorites } = useShop();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();

    if (value.length === 0) {
      router.push("/catalog");
      return;
    }

    router.push(`/catalog?q=${encodeURIComponent(value)}`);
    setMenuOpen(false);
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoBadge}>DO</span>
            <span>
              divan-online
              <small>интернет-магазин мебели</small>
            </span>
          </Link>

          <button
            type="button"
            className={styles.burger}
            onClick={() => setMenuOpen((prev) => prev === false)}
          >
            Меню
          </button>

          <form className={styles.search} onSubmit={onSearch}>
            <input
              type="search"
              placeholder="Поиск по каталогу"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Поиск"
            />
            <button type="submit">Найти</button>
          </form>

          <nav className={styles.actions}>
            <Link href="/favorites">Избранное ({favorites.length})</Link>
            <Link href="/cart">Корзина ({cartCount})</Link>
            <Link href="/account">Личный кабинет</Link>
          </nav>
        </div>

        <nav className={`${styles.menu} ${menuOpen ? styles.menuOpen : ""}`}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

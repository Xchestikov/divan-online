import Link from "next/link";

import { NAV_LINKS } from "@/lib/data";

import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <h2>divan-online</h2>
          <p>
            Интернет-магазин мебели с фокусом на диваны, удобный подбор и быструю
            доставку.
          </p>
        </div>

        <nav className={styles.menu}>
          {NAV_LINKS.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.contacts}>
          <a href="tel:+78005553535">8 (800) 555-35-35</a>
          <a href="mailto:sale@divan-online.ru">sale@divan-online.ru</a>
          <p>Ежедневно: 09:00-21:00</p>
        </div>
      </div>
    </footer>
  );
}

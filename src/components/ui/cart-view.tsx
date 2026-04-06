"use client";

import Link from "next/link";

import { useShop } from "@/components/providers/shop-provider";
import { PRODUCTS } from "@/lib/data";
import { formatPrice } from "@/lib/format";

import styles from "./cart-view.module.css";

export function CartView() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useShop();

  const rows = cart
    .map((item) => {
      const product = PRODUCTS.find((value) => value.id === item.productId);

      if (product === undefined) {
        return null;
      }

      return {
        product,
        quantity: item.quantity,
        sum: item.quantity * product.price,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const total = rows.reduce((sum, row) => sum + row.sum, 0);

  if (rows.length === 0) {
    return (
      <section className={"section " + styles.empty}>
        <h1>Корзина пуста</h1>
        <p>Добавьте товары из каталога, чтобы оформить заказ.</p>
        <Link href="/catalog" className="btn">
          Перейти в каталог
        </Link>
      </section>
    );
  }

  return (
    <div className={styles.page}>
      <section className={"section " + styles.list}>
        <h1>Корзина</h1>

        {rows.map((row) => (
          <article key={row.product.id} className={styles.row}>
            <div>
              <Link href={"/product/" + row.product.slug} className={styles.name}>
                {row.product.name}
              </Link>
              <p>{row.product.shortDescription}</p>
            </div>

            <div className={styles.controls}>
              <label>
                Кол-во
                <input
                  type="number"
                  min={1}
                  value={row.quantity}
                  onChange={(event) =>
                    updateQuantity(row.product.id, Number(event.target.value) || 1)
                  }
                />
              </label>

              <strong>{formatPrice(row.sum)} ₽</strong>

              <button type="button" onClick={() => removeFromCart(row.product.id)}>
                Удалить
              </button>
            </div>
          </article>
        ))}
      </section>

      <aside className={"section " + styles.summary}>
        <h2>Итого</h2>
        <p>{formatPrice(total)} ₽</p>
        <Link href="/checkout" className="btn">
          Оформить заказ
        </Link>
        <button type="button" className="btn-light" onClick={clearCart}>
          Очистить корзину
        </button>
      </aside>
    </div>
  );
}

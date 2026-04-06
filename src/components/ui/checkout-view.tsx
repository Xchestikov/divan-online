"use client";

import { FormEvent, useMemo, useState } from "react";

import { useShop } from "@/components/providers/shop-provider";
import { PRODUCTS } from "@/lib/data";
import { formatPrice } from "@/lib/format";

import styles from "./checkout-view.module.css";

export function CheckoutView() {
  const { cart, clearCart } = useShop();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const items = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS.find((value) => value.id === item.productId);

        if (product === undefined) {
          return null;
        }

        return {
          productId: product.id,
          quantity: item.quantity,
          price: product.price,
          title: product.name,
          sum: product.price * item.quantity,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [cart]);

  const total = items.reduce((sum, item) => sum + item.sum, 0);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (items.length === 0) {
      setMessage("Корзина пуста");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          address,
          comment,
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
          total,
        }),
      });

      if (response.ok === false) {
        throw new Error("Не удалось создать заказ");
      }

      setMessage("Заказ оформлен. Менеджер свяжется с вами.");
      setName("");
      setPhone("");
      setAddress("");
      setComment("");
      clearCart();
    } catch {
      setMessage("Ошибка оформления. Попробуйте снова.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <section className={"section " + styles.formWrap}>
        <h1>Оформление заказа</h1>

        <form onSubmit={onSubmit} className={styles.form}>
          <label>
            Имя
            <input value={name} onChange={(event) => setName(event.target.value)} required />
          </label>

          <label>
            Телефон
            <input value={phone} onChange={(event) => setPhone(event.target.value)} required />
          </label>

          <label>
            Адрес
            <input
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              required
            />
          </label>

          <label>
            Комментарий
            <textarea value={comment} onChange={(event) => setComment(event.target.value)} rows={4} />
          </label>

          <button className="btn" disabled={loading} type="submit">
            {loading ? "Оформляем..." : "Подтвердить заказ"}
          </button>

          {message.length > 0 ? <p className={styles.message}>{message}</p> : null}
        </form>
      </section>

      <aside className={"section " + styles.summary}>
        <h2>Ваш заказ</h2>

        {items.map((item) => (
          <article key={item.productId}>
            <p>{item.title}</p>
            <small>
              {item.quantity} x {formatPrice(item.price)} ₽
            </small>
          </article>
        ))}

        {items.length === 0 ? <p>Корзина пуста.</p> : null}

        <div className={styles.total}>
          <span>Итого</span>
          <strong>{formatPrice(total)} ₽</strong>
        </div>
      </aside>
    </div>
  );
}

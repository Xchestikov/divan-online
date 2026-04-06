"use client";

import { FormEvent, useMemo, useState } from "react";

import { LeadType } from "@/lib/types";

import styles from "./lead-form.module.css";

type Variant = "quick" | "oneClick" | "full" | "quiz";

interface LeadFormProps {
  variant: Variant;
  title?: string;
  productName?: string;
  className?: string;
}

const TITLES: Record<Variant, string> = {
  quick: "Быстрая заявка",
  oneClick: "Купить в 1 клик",
  full: "Полная заявка",
  quiz: "Подбор дивана",
};

export function LeadForm({ variant, title, productName, className }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [comment, setComment] = useState("");
  const [sofaType, setSofaType] = useState("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [budget, setBudget] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const type: LeadType = useMemo(() => {
    if (variant === "quick") {
      return "quick";
    }

    if (variant === "oneClick") {
      return "oneClick";
    }

    if (variant === "full") {
      return "full";
    }

    return "quiz";
  }, [variant]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim().length === 0 || phone.trim().length === 0) {
      setMessage("Заполните имя и телефон");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          name,
          phone,
          address,
          comment: [productName, comment].filter(Boolean).join("; "),
          sofaType,
          size,
          color,
          budget,
        }),
      });

      if (response.ok === false) {
        throw new Error("Не удалось отправить заявку");
      }

      setName("");
      setPhone("");
      setAddress("");
      setComment("");
      setSofaType("");
      setSize("");
      setColor("");
      setBudget("");
      setMessage("Заявка отправлена. Менеджер свяжется с вами в ближайшее время.");
    } catch {
      setMessage("Произошла ошибка. Попробуйте еще раз.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className={`${styles.form} ${className ?? ""}`} onSubmit={onSubmit}>
      <h3>{title ?? TITLES[variant]}</h3>

      <div className={styles.fields}>
        <label>
          Имя
          <input value={name} onChange={(event) => setName(event.target.value)} required />
        </label>

        <label>
          Телефон
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            placeholder="+7 (___) ___-__-__"
          />
        </label>

        {variant === "full" ? (
          <label>
            Адрес
            <input value={address} onChange={(event) => setAddress(event.target.value)} />
          </label>
        ) : null}

        {variant === "full" ? (
          <label>
            Комментарий
            <textarea value={comment} onChange={(event) => setComment(event.target.value)} rows={3} />
          </label>
        ) : null}

        {variant === "quiz" ? (
          <>
            <label>
              Тип дивана
              <select value={sofaType} onChange={(event) => setSofaType(event.target.value)}>
                <option value="">Выберите</option>
                <option value="Прямой">Прямой</option>
                <option value="Угловой">Угловой</option>
                <option value="П-образный">П-образный</option>
                <option value="Модульный">Модульный</option>
              </select>
            </label>

            <label>
              Размер
              <input value={size} onChange={(event) => setSize(event.target.value)} placeholder="например, 240x160" />
            </label>

            <label>
              Цвет
              <input value={color} onChange={(event) => setColor(event.target.value)} placeholder="бежевый" />
            </label>

            <label>
              Бюджет
              <input value={budget} onChange={(event) => setBudget(event.target.value)} placeholder="до 80 000 ₽" />
            </label>
          </>
        ) : null}
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Отправка..." : "Отправить"}
      </button>

      {message.length > 0 ? <p className={styles.message}>{message}</p> : null}
    </form>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

import { LeadForm } from "@/components/forms/lead-form";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Личный кабинет",
  description: "История заказов, избранные товары и данные пользователя.",
};

export default function AccountPage() {
  return (
    <div className={styles.page}>
      <section className="section">
        <h1>Личный кабинет</h1>
        <p>
          Демо-версия кабинета: структура для регистрации/входа, истории заказов и управления
          профилем.
        </p>
      </section>

      <section className={"section " + styles.cards}>
        <article>
          <h2>Регистрация / вход</h2>
          <p>Подключается через auth-провайдер (например, NextAuth, Clerk или Firebase Auth).</p>
          <button className="btn" type="button">
            Войти
          </button>
        </article>

        <article>
          <h2>История заказов</h2>
          <p>Заказы отображаются в профиле после привязки пользователя и backend API.</p>
          <Link href="/admin">Посмотреть заказы в админке</Link>
        </article>

        <article>
          <h2>Избранные товары</h2>
          <p>Избранное синхронизируется между устройствами после авторизации.</p>
          <Link href="/favorites">Открыть избранное</Link>
        </article>

        <article>
          <h2>Данные пользователя</h2>
          <p>ФИО, телефон, адреса доставки и настройки уведомлений.</p>
          <button type="button" className="btn-light">
            Редактировать профиль
          </button>
        </article>
      </section>

      <section className="section">
        <LeadForm variant="full" title="Полная заявка" />
      </section>
    </div>
  );
}

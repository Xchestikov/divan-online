"use client";

import { useEffect, useState } from "react";

import { PRODUCTS } from "@/lib/data";
import { formatDate, formatPrice } from "@/lib/format";
import { Lead, LeadStatus, Order } from "@/lib/types";

import styles from "./admin-dashboard.module.css";

const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "Новая",
  in_progress: "В работе",
  done: "Завершена",
};

export function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const [leadsResponse, ordersResponse] = await Promise.all([
          fetch("/api/leads"),
          fetch("/api/orders"),
        ]);

        const leadsData = await leadsResponse.json();
        const ordersData = await ordersResponse.json();

        setLeads(Array.isArray(leadsData?.leads) ? leadsData.leads : []);
        setOrders(Array.isArray(ordersData?.orders) ? ordersData.orders : []);
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, []);

  async function setLeadStatus(id: string, status: LeadStatus) {
    const response = await fetch("/api/leads/" + id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (response.ok === false) {
      return;
    }

    const payload = await response.json();

    setLeads((prev) => prev.map((lead) => (lead.id === id ? payload.lead : lead)));
  }

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <h2>Товары (CRUD)</h2>
        <p>Заготовка админ-раздела для управления каталогом.</p>

        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th>Название</th>
                <th>Категория</th>
                <th>Цена</th>
                <th>Наличие</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTS.slice(0, 6).map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{formatPrice(product.price)} ₽</td>
                  <td>{product.inStock ? "Да" : "Нет"}</td>
                  <td>
                    <button type="button">Редактировать</button>
                    <button type="button">Удалить</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={styles.card}>
        <h2>Заявки</h2>
        <p>Статусы: новая / в работе / завершена.</p>

        {loading ? <p>Загрузка...</p> : null}

        <div className={styles.list}>
          {leads.map((lead) => (
            <article key={lead.id} className={styles.leadItem}>
              <div>
                <strong>{lead.name}</strong>
                <p>{lead.phone}</p>
                <p>
                  Тип: {lead.type} | {formatDate(lead.createdAt)}
                </p>
              </div>

              <select
                value={lead.status}
                onChange={(event) => setLeadStatus(lead.id, event.target.value as LeadStatus)}
              >
                {Object.entries(STATUS_LABELS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </article>
          ))}

          {leads.length === 0 && loading === false ? <p>Пока нет заявок.</p> : null}
        </div>
      </section>

      <section className={styles.card}>
        <h2>Заказы</h2>

        <div className={styles.list}>
          {orders.map((order) => (
            <article key={order.id} className={styles.orderItem}>
              <div>
                <strong>{order.name}</strong>
                <p>{order.phone}</p>
                <p>{order.address}</p>
              </div>
              <div>
                <p>{formatPrice(order.total)} ₽</p>
                <p>{formatDate(order.createdAt)}</p>
              </div>
            </article>
          ))}

          {orders.length === 0 && loading === false ? <p>Пока нет заказов.</p> : null}
        </div>
      </section>

      <section className={styles.cardGrid}>
        <article>
          <h3>Категории</h3>
          <p>Добавление и редактирование категорий каталога.</p>
        </article>
        <article>
          <h3>Пользователи</h3>
          <p>Просмотр профилей и активности покупателей.</p>
        </article>
        <article>
          <h3>Блог</h3>
          <p>Создание и публикация статей, SEO-поля для каждой записи.</p>
        </article>
        <article>
          <h3>Акции и скидки</h3>
          <p>Управление промокампаниями, баннерами и таймерами.</p>
        </article>
        <article>
          <h3>SEO</h3>
          <p>Настройка title, description и индексации страниц.</p>
        </article>
      </section>
    </div>
  );
}

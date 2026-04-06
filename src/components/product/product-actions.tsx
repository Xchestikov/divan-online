"use client";

import { useState } from "react";

import { LeadForm } from "@/components/forms/lead-form";
import { useShop } from "@/components/providers/shop-provider";
import { Product } from "@/lib/types";

import styles from "./product-actions.module.css";

export function ProductActions({ product }: { product: Product }) {
  const { addToCart, isFavorite, toggleFavorite } = useShop();
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [selectedMaterial, setSelectedMaterial] = useState(product.materials[0] ?? "");
  const [configuration, setConfiguration] = useState(product.sofaType ?? "Базовая");

  return (
    <section className={styles.wrapper}>
      <h2>Выбор параметров</h2>

      <div className={styles.controls}>
        <label>
          Цвет
          <select value={selectedColor} onChange={(event) => setSelectedColor(event.target.value)}>
            {product.colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </label>

        <label>
          Ткань
          <select value={selectedMaterial} onChange={(event) => setSelectedMaterial(event.target.value)}>
            {product.materials.map((material) => (
              <option key={material} value={material}>
                {material}
              </option>
            ))}
          </select>
        </label>

        <label>
          Конфигурация
          <input value={configuration} onChange={(event) => setConfiguration(event.target.value)} />
        </label>
      </div>

      <div className={styles.actions}>
        <button type="button" onClick={() => addToCart(product.id, 1)}>
          В корзину
        </button>
        <button type="button" onClick={() => toggleFavorite(product.id)}>
          {isFavorite(product.id) ? "В избранном" : "В избранное"}
        </button>
      </div>

      <LeadForm
        variant="oneClick"
        title="Купить в 1 клик"
        productName={product.name + " / " + selectedColor + " / " + selectedMaterial + " / " + configuration}
      />
    </section>
  );
}

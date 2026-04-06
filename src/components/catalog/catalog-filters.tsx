"use client";

import styles from "./catalog-filters.module.css";

export interface CatalogFilterState {
  category: string;
  sofaType: string;
  color: string;
  material: string;
  mechanism: string;
  inStockOnly: boolean;
  minPrice: string;
  maxPrice: string;
}

interface CatalogFiltersProps {
  values: CatalogFilterState;
  onChange: (patch: Partial<CatalogFilterState>) => void;
  categories: string[];
  sofaTypes: string[];
  colors: string[];
  materials: string[];
  mechanisms: string[];
}

export function CatalogFilters({
  values,
  onChange,
  categories,
  sofaTypes,
  colors,
  materials,
  mechanisms,
}: CatalogFiltersProps) {
  return (
    <aside className={styles.filters}>
      <h2>Фильтры</h2>

      <div className={styles.group}>
        <label htmlFor="category">Категория</label>
        <select
          id="category"
          value={values.category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="">Все</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="sofaType">Тип дивана</label>
        <select
          id="sofaType"
          value={values.sofaType}
          onChange={(event) => onChange({ sofaType: event.target.value })}
        >
          <option value="">Все</option>
          {sofaTypes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="minPrice">Цена от</label>
          <input
            id="minPrice"
            type="number"
            placeholder="0"
            value={values.minPrice}
            onChange={(event) => onChange({ minPrice: event.target.value })}
          />
        </div>

        <div className={styles.group}>
          <label htmlFor="maxPrice">Цена до</label>
          <input
            id="maxPrice"
            type="number"
            placeholder="200000"
            value={values.maxPrice}
            onChange={(event) => onChange({ maxPrice: event.target.value })}
          />
        </div>
      </div>

      <div className={styles.group}>
        <label htmlFor="color">Цвет</label>
        <select id="color" value={values.color} onChange={(event) => onChange({ color: event.target.value })}>
          <option value="">Все</option>
          {colors.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="material">Материал</label>
        <select
          id="material"
          value={values.material}
          onChange={(event) => onChange({ material: event.target.value })}
        >
          <option value="">Все</option>
          {materials.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label htmlFor="mechanism">Механизм</label>
        <select
          id="mechanism"
          value={values.mechanism}
          onChange={(event) => onChange({ mechanism: event.target.value })}
        >
          <option value="">Все</option>
          {mechanisms.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={values.inStockOnly}
          onChange={(event) => onChange({ inStockOnly: event.target.checked })}
        />
        Только в наличии
      </label>
    </aside>
  );
}

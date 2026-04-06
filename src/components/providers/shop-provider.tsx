"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

interface CartItemState {
  productId: string;
  quantity: number;
}

interface ShopContextValue {
  cart: CartItemState[];
  favorites: string[];
  cartCount: number;
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => void;
}

const ShopContext = createContext<ShopContextValue | undefined>(undefined);

const STORAGE_KEY = "divan-online:store";

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItemState[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw === null) {
        return [];
      }

      const parsed = JSON.parse(raw);
      return Array.isArray(parsed?.cart) ? parsed.cart : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);

      if (raw === null) {
        return [];
      }

      const parsed = JSON.parse(raw);
      return Array.isArray(parsed?.favorites) ? parsed.favorites : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, favorites }));
  }, [cart, favorites]);

  const value = useMemo<ShopContextValue>(() => {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return {
      cart,
      favorites,
      cartCount,
      addToCart: (productId, quantity = 1) => {
        setCart((prev) => {
          const existing = prev.find((item) => item.productId === productId);

          if (existing) {
            return prev.map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity + Math.max(1, quantity) }
                : item,
            );
          }

          return [...prev, { productId, quantity: Math.max(1, quantity) }];
        });
      },
      removeFromCart: (productId) => {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
      },
      updateQuantity: (productId, quantity) => {
        const nextQuantity = Math.max(1, quantity);

        setCart((prev) =>
          prev.map((item) =>
            item.productId === productId ? { ...item, quantity: nextQuantity } : item,
          ),
        );
      },
      clearCart: () => setCart([]),
      isFavorite: (productId) => favorites.includes(productId),
      toggleFavorite: (productId) => {
        setFavorites((prev) =>
          prev.includes(productId)
            ? prev.filter((valueId) => valueId !== productId)
            : [...prev, productId],
        );
      },
    };
  }, [cart, favorites]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);

  if (context === undefined) {
    throw new Error("useShop must be used within ShopProvider");
  }

  return context;
}

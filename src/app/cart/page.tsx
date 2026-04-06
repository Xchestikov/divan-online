import type { Metadata } from "next";

import { CartView } from "@/components/ui/cart-view";

export const metadata: Metadata = {
  title: "Корзина",
  description: "Корзина товаров для оформления заказа.",
};

export default function CartPage() {
  return <CartView />;
}

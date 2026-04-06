import type { Metadata } from "next";

import { CheckoutView } from "@/components/ui/checkout-view";

export const metadata: Metadata = {
  title: "Оформление заказа",
  description: "Страница оформления заказа: имя, телефон, адрес и комментарий.",
};

export default function CheckoutPage() {
  return <CheckoutView />;
}

import type { Metadata } from "next";

import { FavoritesView } from "@/components/ui/favorites-view";

export const metadata: Metadata = {
  title: "Избранное",
  description: "Список избранных товаров.",
};

export default function FavoritesPage() {
  return <FavoritesView />;
}

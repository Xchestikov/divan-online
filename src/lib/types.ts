export type MainCategory =
  | "Диваны"
  | "Кресла"
  | "Пуфы"
  | "Гостиные"
  | "Спальни"
  | "Товары для дома";

export type SofaType =
  | "Прямой"
  | "Угловой с оттоманкой"
  | "Угловой классический"
  | "П-образный"
  | "Модульный";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: MainCategory;
  sofaType?: SofaType;
  isHit?: boolean;
  isSale?: boolean;
  price: number;
  oldPrice?: number;
  size: string;
  colors: string[];
  materials: string[];
  mechanism: string;
  inStock: boolean;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
  image: string;
  gallery: string[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  publishedAt: string;
  readTime: string;
  sections: Array<{
    heading: string;
    level: 2 | 3;
    content: string;
  }>;
  relatedProductSlugs: string[];
}

export interface CompanyAdvantage {
  title: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
}

export type LeadType = "quick" | "oneClick" | "full" | "quiz";
export type LeadStatus = "new" | "in_progress" | "done";

export interface Lead {
  id: string;
  type: LeadType;
  name: string;
  phone: string;
  address?: string;
  comment?: string;
  sofaType?: string;
  size?: string;
  color?: string;
  budget?: string;
  status: LeadStatus;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  name: string;
  phone: string;
  address: string;
  comment?: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
  status: LeadStatus;
}

export interface Promotion {
  id: string;
  title: string;
  text: string;
  expiresAt: string;
}

export interface SeoPage {
  slug: string;
  title: string;
  description: string;
}

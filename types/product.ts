export interface Product {
  id: string;
  slug: string;
  name: string;
  description?: string;
  categoryId: string;
  mrp: number;
  price: number;
  currency: string;
  weight: string;
  packaging: "box" | "pouch" | "loose" | "unspecified";
  images: string[];
  isActive: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

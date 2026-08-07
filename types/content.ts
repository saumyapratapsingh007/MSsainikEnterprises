import type { Product } from "./product";
import type { User } from "./customer";

export interface Feedback {
  id: string;
  customerName: string;
  message: string;
  rating?: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole?: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  relatedProductIds: Product["id"][];
}

export interface Review {
  id: string;
  productId: Product["id"];
  userId: User["id"];
  rating: number;
  comment?: string;
}

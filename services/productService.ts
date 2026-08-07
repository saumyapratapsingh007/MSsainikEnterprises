import { products } from "@/data/products";
import type { Product } from "@/types";

export interface ProductService {
  listProducts(): Promise<Product[]>;
  getProduct(slug: string): Promise<Product | undefined>;
}

export const productService: ProductService = {
  async listProducts() {
    return products.filter((product) => product.isActive);
  },
  async getProduct(slug) {
    return products.find((product) => product.slug === slug);
  },
};

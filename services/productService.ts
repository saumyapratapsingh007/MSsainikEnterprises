export interface ProductService {
  listProducts(): Promise<unknown[]>;
  getProduct(): Promise<unknown>;
}

export const productService: ProductService = {
  async listProducts() {
    throw new Error("Product service is not implemented.");
  },
  async getProduct() {
    throw new Error("Product service is not implemented.");
  },
};

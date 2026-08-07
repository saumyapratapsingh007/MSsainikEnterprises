export interface OrderService {
  createOrder(): Promise<unknown>;
  getOrder(): Promise<unknown>;
}

export const orderService: OrderService = {
  async createOrder() {
    throw new Error("Order service is not implemented.");
  },
  async getOrder() {
    throw new Error("Order service is not implemented.");
  },
};

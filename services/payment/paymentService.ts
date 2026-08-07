export interface PaymentService {
  createPaymentIntent(): Promise<unknown>;
}

export const paymentService: PaymentService = {
  async createPaymentIntent() {
    throw new Error("Payment service is not implemented.");
  },
};

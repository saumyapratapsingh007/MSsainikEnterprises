export interface EmailService {
  sendContactEmail(): Promise<void>;
  sendOrderEmail(): Promise<void>;
}

export const emailService: EmailService = {
  async sendContactEmail() {
    throw new Error("Email service is not implemented.");
  },
  async sendOrderEmail() {
    throw new Error("Email service is not implemented.");
  },
};

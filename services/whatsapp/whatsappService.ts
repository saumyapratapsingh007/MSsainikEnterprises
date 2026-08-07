export interface WhatsAppService {
  createMessageLink(): string;
}

export const whatsappService: WhatsAppService = {
  createMessageLink() {
    throw new Error("WhatsApp service is not implemented.");
  },
};

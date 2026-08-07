export interface InventoryService {
  getAvailability(): Promise<unknown>;
}

export const inventoryService: InventoryService = {
  async getAvailability() {
    throw new Error("Inventory service is not implemented.");
  },
};

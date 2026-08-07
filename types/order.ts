import type { Address, Customer } from "./customer";
import type { CartItem } from "./cart";

export interface Order {
  id: string;
  customerId: Customer["id"];
  items: CartItem[];
  shippingAddress: Address;
  billingAddress: Address;
  status: "draft" | "placed" | "paid" | "shipped" | "delivered" | "cancelled";
  total: number;
  currency: string;
}

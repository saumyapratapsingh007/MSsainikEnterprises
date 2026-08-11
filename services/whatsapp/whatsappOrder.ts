import { contactConfig } from "@/config";
import { products } from "@/data/products";
import type { CartItem } from "@/types";
import { formatCurrency } from "@/utils";

export function createWhatsAppOrderUrl(items: CartItem[], number = contactConfig.primaryWhatsAppNumber) {
  const validItems = items.map((item) => ({ item, product: products.find((product) => product.id === item.productId) })).filter((entry): entry is { item: CartItem; product: (typeof products)[number] } => Boolean(entry.product) && entry.item.quantity > 0 && entry.item.unitPrice >= 0);
  if (!validItems.length) return null;
  const lines = validItems.map(({ item, product }, index) => `${index + 1}. *${product.name}*\n   ${product.weight} ${product.packaging}\n   Qty: ${item.quantity}\n   Unit Price: ${formatCurrency(item.unitPrice, product.currency)}\n   Total: ${formatCurrency(item.unitPrice * item.quantity, product.currency)}`);
  const total = validItems.reduce((sum, { item }) => sum + item.unitPrice * item.quantity, 0);
  const message = `🛒 *MS SAINIK MASALE — ORDER REQUEST*\n\n━━━━━━━━━━━━━━━━━━\n\n*ORDER DETAILS*\n\n${lines.join("\n\n")}\n\n━━━━━━━━━━━━━━━━━━\n\n*ORDER TOTAL*\n\nSubtotal: ${formatCurrency(total)}\nTotal: ${formatCurrency(total)}\n\n━━━━━━━━━━━━━━━━━━\n\nPlease confirm the order and share the next steps.\n\nThank you,\nMS Sainik Masale`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

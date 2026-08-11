"use client";

import { MessageCircle, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { createWhatsAppOrderUrl } from "@/services/whatsapp/whatsappOrder";
import { useCartStore } from "@/store/cartStore";

export function CartPanel() {
  const [open, setOpen] = useState(false);
  const { items, updateQuantity, removeItem } = useCartStore();
  const total = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const orderUrl = createWhatsAppOrderUrl(items);
  return <><button onClick={() => setOpen(true)} className="relative grid size-11 place-items-center rounded-full border border-current/15" aria-label="Open cart"><ShoppingBag className="size-4" />{items.length ? <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-[var(--color-chilli)] text-[10px] text-white">{items.reduce((sum, item) => sum + item.quantity, 0)}</span> : null}</button>{open ? <aside className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col bg-[var(--color-off-white)] p-6 shadow-2xl"><div className="flex items-center justify-between"><h2 className="font-serif text-3xl">Your cart</h2><button onClick={() => setOpen(false)} aria-label="Close cart"><X /></button></div><div className="mt-8 flex-1 space-y-4 overflow-auto">{items.length ? items.map((item) => <div key={item.productId} className="flex justify-between border-b border-black/10 pb-4"><div><p className="font-medium">{item.productId.replaceAll("-", " ")}</p><p className="text-sm text-[var(--color-stone)]">₹{item.unitPrice} each</p></div><div className="flex items-center gap-2"><button onClick={() => updateQuantity(item.productId, item.quantity - 1)}><Minus className="size-4" /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.productId, item.quantity + 1)}><Plus className="size-4" /></button><button onClick={() => removeItem(item.productId)} className="ml-2 text-xs underline">Remove</button></div></div>) : <p className="text-[var(--color-stone)]">Your cart is empty. Add a spice to begin your order.</p>}</div><div className="border-t border-black/10 pt-5"><div className="mb-4 flex justify-between font-medium"><span>Total</span><span>₹{total}</span></div>{orderUrl ? <a href={orderUrl} target="_blank" rel="noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--color-success)] text-sm font-semibold text-white"><MessageCircle className="size-4" />Order on WhatsApp</a> : <button disabled className="h-12 w-full rounded-full bg-black/10 text-sm">Add items to order</button>}</div></aside> : null}</>;
}

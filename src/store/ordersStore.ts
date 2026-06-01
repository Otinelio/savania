import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "./cartStore";

export type OrderStatus = "En attente" | "Confirmé" | "Servi" | "Annulé";

export interface SavaniaOrder {
  id: string;
  tableNumber: string;
  guestName: string;
  guests?: number;
  items: { id: string; name: string; qty: number; price: number }[];
  totalPrice: number;
  timestamp: number;
  status: OrderStatus;
}

interface OrdersState {
  orders: SavaniaOrder[];
  addOrder: (o: Omit<SavaniaOrder, "id" | "timestamp" | "status">) => SavaniaOrder;
  setStatus: (id: string, status: OrderStatus) => void;
  remove: (id: string) => void;
  hydrate: () => void;
}

export const useOrders = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (o) => {
        const order: SavaniaOrder = {
          ...o,
          id: `ord_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          timestamp: Date.now(),
          status: "En attente",
        };
        set({ orders: [order, ...get().orders] });
        return order;
      },
      setStatus: (id, status) =>
        set({ orders: get().orders.map((o) => (o.id === id ? { ...o, status } : o)) }),
      remove: (id) => set({ orders: get().orders.filter((o) => o.id !== id) }),
      hydrate: () => {
        // Force re-read from localStorage (used by reception polling)
        try {
          const raw = localStorage.getItem("savania_orders");
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed?.state?.orders) set({ orders: parsed.state.orders });
          }
        } catch {}
      },
    }),
    { name: "savania_orders" }
  )
);

export function linesToOrderItems(lines: CartLine[]) {
  return lines.map((l) => ({
    id: l.item.id,
    name: l.item.name,
    qty: l.qty,
    price: l.item.price,
  }));
}

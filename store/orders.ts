import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderRecord } from '@/types';

interface OrderState {
  orders: OrderRecord[];
  isHistoryOpen: boolean;
  setHistoryOpen: (open: boolean) => void;
  addOrder: (order: OrderRecord) => void;
  removeOrder: (code: string) => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      isHistoryOpen: false,

      setHistoryOpen: (open) => set({ isHistoryOpen: open }),

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders].slice(0, 30),
        })),

      removeOrder: (code) =>
        set((state) => ({
          orders: state.orders.filter((o) => o.code !== code),
        })),
    }),
    {
      name: 'bode-orders',
      partialize: (state) => ({ orders: state.orders }),
    }
  )
);

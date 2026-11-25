import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem } from '@/types';

export type CartStep = 'items' | 'checkout' | 'success';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  step: CartStep;
  setIsOpen: (open: boolean, initialStep?: CartStep) => void;
  setStep: (step: CartStep) => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, delta: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      step: 'items',

      setIsOpen: (open, initialStep) =>
        set((state) => ({
          isOpen: open,
          step: open ? (initialStep ?? 'items') : 'items',
        })),

      setStep: (step) => set({ step }),

      addItem: (product, quantity = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === product.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === product.id
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return { items: [...state.items, { ...product, quantity }] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        })),

      updateQuantity: (productId, delta) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.id === productId
                ? { ...i, quantity: Math.max(0, i.quantity + delta) }
                : i
            )
            .filter((i) => i.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    {
      name: 'bode-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

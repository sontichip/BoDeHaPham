import { create } from 'zustand';
import type { Product } from '@/types';
import { PRODUCTS } from '@/lib/mock-data';
import { applySheetPatches, fetchSheetPricing } from '@/lib/sheets-pricing';

interface ProductsState {
  products: Product[];
  isSynced: boolean;
  isLoading: boolean;
  syncFromSheet: () => Promise<void>;
}

let inflightPromise: Promise<void> | null = null;

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: PRODUCTS,
  isSynced: false,
  isLoading: false,

  syncFromSheet: async () => {
    if (get().isSynced) return;
    if (inflightPromise) return inflightPromise;

    set({ isLoading: true });
    inflightPromise = (async () => {
      const patches = await fetchSheetPricing();
      if (patches && patches.length > 0) {
        set({
          products: applySheetPatches(PRODUCTS, patches),
          isSynced: true,
          isLoading: false,
        });
      } else {
        set({ isLoading: false });
      }
      inflightPromise = null;
    })();

    return inflightPromise;
  },
}));

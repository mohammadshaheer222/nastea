'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),
      addItem: (newItem, quantity = 1) => {
        const items = get().items;
        const existingIndex = items.findIndex(
          (i) => i.productId === newItem.productId && i.variantId === newItem.variantId
        );

        if (existingIndex > -1) {
          const updated = [...items];
          const nextQty = Math.min(
            newItem.stock || 50,
            updated[existingIndex].quantity + quantity
          );
          updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
          set({ items: updated, isOpen: true });
        } else {
          set({
            items: [
              ...items,
              {
                ...newItem,
                quantity: Math.min(newItem.stock || 50, Math.max(1, quantity)),
              },
            ],
            isOpen: true,
          });
        }
      },
      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.productId === productId && item.variantId === variantId
              ? { ...item, quantity: Math.min(item.stock || 50, quantity) }
              : item
          ),
        });
      },
      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          ),
        });
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'nastea-cart',
      partialize: (state) => ({ items: state.items }),
    }
  )
);

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, DesignElement } from './types';

interface ConfiguratorState {
  cart: CartItem[];
  currentDesign: DesignElement[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  setCurrentDesign: (design: DesignElement[]) => void;
  clearCart: () => void;
}

export const useStore = create<ConfiguratorState>()(
  persist(
    (set) => ({
      cart: [],
      currentDesign: [],
      addToCart: (item) =>
        set((state) => ({
          cart: [...state.cart, { ...item, id: `cart-${Date.now()}` }],
        })),
      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) =>
            item.id === id ? { ...item, quantity } : item
          ),
        })),
      setCurrentDesign: (design) => set({ currentDesign: design }),
      clearCart: () => set({ cart: [] }),
    }),
    { name: 'embroidery-configurator' }
  )
);

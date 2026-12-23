import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { useStore } from './StoreContext';
import type { CartItem, CustomizationEntry, Product } from '../types/catalog';

export interface CartLine extends CartItem {
  unavailable: boolean;
}

interface CartValue {
  items: CartLine[];
  count: number;
  subtotal: number;
  addItem: (product: Product, quantity: number, customization: CustomizationEntry[]) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);

export const MAX_QTY = 99;

function lineKey(productId: string, customization: CustomizationEntry[]): string {
  return `${productId}::${JSON.stringify(customization.map((c) => [c.key, c.value]))}`;
}

export function CartProvider({ children }: {children: React.ReactNode;}) {
  const { products } = useStore();
  const [raw, setRaw] = usePersistentState<CartItem[]>('cafalana.v1.cart', []);

  const items = useMemo<CartLine[]>(
    () =>
    raw.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return { ...item, price: product?.price ?? item.price, name: product?.name ?? item.name, unavailable: !product || !product.active };
    }),
    [raw, products]
  );

  const addItem = useCallback(
    (product: Product, quantity: number, customization: CustomizationEntry[]) => {
      const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity)));
      const key = lineKey(product.id, customization);
      setRaw((prev) => {
        const existing = prev.find((i) => lineKey(i.productId, i.customization) === key);
        if (existing) return prev.map((i) => i.lineId === existing.lineId ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + qty) } : i);
        return [
        ...prev,
        {
          lineId: `${product.id}-${Date.now().toString(36)}`,
          productId: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          quantity: qty,
          customization
        }];

      });
    },
    [setRaw]
  );

  const updateQuantity = useCallback(
    (lineId: string, quantity: number) => {
      const qty = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity) || 1));
      setRaw((prev) => prev.map((i) => i.lineId === lineId ? { ...i, quantity: qty } : i));
    },
    [setRaw]
  );

  const removeItem = useCallback((lineId: string) => setRaw((prev) => prev.filter((i) => i.lineId !== lineId)), [setRaw]);
  const clear = useCallback(() => setRaw([]), [setRaw]);

  const value = useMemo<CartValue>(() => {
    const available = items.filter((i) => !i.unavailable);
    return {
      items,
      count: items.reduce((s, i) => s + i.quantity, 0),
      subtotal: available.reduce((s, i) => s + i.price * i.quantity, 0),
      addItem,
      updateQuantity,
      removeItem,
      clear
    };
  }, [items, addItem, updateQuantity, removeItem, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
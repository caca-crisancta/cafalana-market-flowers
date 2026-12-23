import React, { createContext, useContext, useMemo, useState } from 'react';

interface StorefrontValue {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  activeProductId: string | null;
  openProduct: (id: string) => void;
  closeProduct: () => void;
}

const StorefrontContext = createContext<StorefrontValue | null>(null);

export function StorefrontProvider({ children }: {children: React.ReactNode;}) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);

  const value = useMemo(
    () => ({
      cartOpen,
      setCartOpen,
      searchOpen,
      setSearchOpen,
      activeProductId,
      openProduct: (id: string) => setActiveProductId(id),
      closeProduct: () => setActiveProductId(null)
    }),
    [cartOpen, searchOpen, activeProductId]
  );

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront(): StorefrontValue {
  const ctx = useContext(StorefrontContext);
  if (!ctx) throw new Error('useStorefront must be used within StorefrontProvider');
  return ctx;
}
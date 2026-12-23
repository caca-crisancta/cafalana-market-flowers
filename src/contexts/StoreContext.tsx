import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { productSeeds } from '../data/products';
import { sampleOrders } from '../data/orders';
import { fulfillmentMethods } from '../data/fulfillmentMethods';
import { sampleAudit } from '../data/reports';
import { generateId } from '../utils/id';
import { nowLocalIso } from '../utils/date';
import { formatRupiah } from '../utils/currency';
import { FULFILLMENT_STATUS_META, ORDER_STATUS_META, nextOrderStatuses } from '../utils/status';
import type { Product } from '../types/catalog';
import type { Fulfillment, FulfillmentMethod, FulfillmentMethodId, FulfillmentStatus, Order, OrderStatus } from '../types/orders';
import type { AuditEvent } from '../types/business';

export interface StoreSettings {
  storeCourierFee: number | null;
  pickupNote: string;
}

export type NewOrderInput = Pick<
  Order,
  'customerName' | 'customerPhone' | 'recipientName' | 'items' | 'method' | 'address' | 'requestedDate' | 'requestedTime' | 'cardMessage' | 'notes' | 'source'>;


export type ProductPatch = Partial<Pick<Product, 'name' | 'description' | 'price' | 'active' | 'featured'>>;
export type OrderDetailsPatch = Partial<Pick<Order, 'recipientName' | 'address' | 'requestedDate' | 'requestedTime' | 'cardMessage' | 'notes'>>;

interface StoreValue {
  products: Product[];
  updateProduct: (id: string, patch: ProductPatch, by: string) => boolean;
  orders: Order[];
  addOrder: (input: NewOrderInput) => Order;
  updateOrderStatus: (id: string, status: OrderStatus, by: string, note?: string) => boolean;
  addInternalNote: (id: string, text: string, by: string) => void;
  updateOrderDetails: (id: string, patch: OrderDetailsPatch, by: string) => void;
  updateFulfillment: (id: string, patch: Partial<Fulfillment>, by: string) => void;
  methods: FulfillmentMethod[];
  setMethodEnabled: (id: FulfillmentMethodId, enabled: boolean, by: string) => void;
  settings: StoreSettings;
  updateSettings: (patch: Partial<StoreSettings>, by: string) => void;
  audit: AuditEvent[];
  logAudit: (event: Omit<AuditEvent, 'id' | 'at'>) => void;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

const defaultSettings: StoreSettings = { storeCourierFee: null, pickupNote: '' };

function seedProducts(): Product[] {
  return productSeeds.map((p) => ({
    ...p,
    badge: p.featured ? 'Pilihan Cafalana' : undefined,
    active: true,
    updatedAt: '2026-10-01T09:00:00',
    updatedBy: 'Data awal'
  }));
}

const FULFILLMENT_SYNC: Partial<Record<OrderStatus, (isPickup: boolean) => FulfillmentStatus>> = {
  siap_diambil: () => 'siap_diambil',
  menunggu_kurir: () => 'menunggu_kurir',
  dalam_pengiriman: () => 'dalam_pengiriman',
  selesai: (isPickup) => isPickup ? 'sudah_diambil' : 'terkirim'
};

export function StoreProvider({ children }: {children: React.ReactNode;}) {
  const [products, setProducts] = usePersistentState<Product[]>('cafalana.v1.products', seedProducts);
  const [orders, setOrders] = usePersistentState<Order[]>('cafalana.v1.orders', sampleOrders);
  const [methods, setMethods] = usePersistentState<FulfillmentMethod[]>('cafalana.v1.methods', fulfillmentMethods);
  const [settings, setSettings] = usePersistentState<StoreSettings>('cafalana.v1.storeSettings', defaultSettings);
  const [audit, setAudit] = usePersistentState<AuditEvent[]>('cafalana.v1.audit', sampleAudit);

  const logAudit = useCallback(
    (event: Omit<AuditEvent, 'id' | 'at'>) => {
      setAudit((prev) => [{ ...event, id: generateId('AUD'), at: nowLocalIso() }, ...prev].slice(0, 300));
    },
    [setAudit]
  );

  const updateProduct = useCallback(
    (id: string, patch: ProductPatch, by: string) => {
      const current = products.find((p) => p.id === id);
      if (!current) return false;
      if (patch.price !== undefined && (!Number.isFinite(patch.price) || patch.price < 0)) return false;
      setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const featured = patch.featured ?? p.featured;
        return { ...p, ...patch, featured, badge: featured ? 'Pilihan Cafalana' : undefined, updatedAt: nowLocalIso(), updatedBy: by };
      })
      );
      if (patch.price !== undefined && patch.price !== current.price) {
        logAudit({ user: by, action: 'Harga produk diubah', record: id, prev: formatRupiah(current.price), next: formatRupiah(patch.price) });
      }
      if (patch.active !== undefined && patch.active !== current.active) {
        logAudit({ user: by, action: patch.active ? 'Produk ditampilkan' : 'Produk disembunyikan', record: id });
      }
      if (patch.name && patch.name !== current.name || patch.description && patch.description !== current.description) {
        logAudit({ user: by, action: 'Informasi produk diubah', record: id });
      }
      return true;
    },
    [products, setProducts, logAudit]
  );

  const addOrder = useCallback(
    (input: NewOrderInput) => {
      const now = nowLocalIso();
      const prefix = `CMF-${now.slice(2, 4)}${now.slice(5, 7)}`;
      const maxSeq = orders.reduce((max, o) => Math.max(max, Number(o.id.slice(-4)) || 0), 0);
      let seq = maxSeq + 1;
      let id = `${prefix}-${String(seq).padStart(4, '0')}`;
      while (orders.some((o) => o.id === id)) {
        seq += 1;
        id = `${prefix}-${String(seq).padStart(4, '0')}`;
      }
      const order: Order = {
        ...input,
        id,
        createdAt: now,
        status: 'pesanan_masuk',
        history: [{ status: 'pesanan_masuk', at: now, by: 'Checkout website', note: 'Ringkasan disiapkan untuk WhatsApp. Menunggu pesan pelanggan.' }],
        internalNotes: [],
        fulfillment: { status: 'belum_dijadwalkan' }
      };
      setOrders((prev) => [order, ...prev]);
      return order;
    },
    [orders, setOrders]
  );

  const updateOrderStatus = useCallback(
    (id: string, status: OrderStatus, by: string, note?: string) => {
      const order = orders.find((o) => o.id === id);
      if (!order || !nextOrderStatuses(order.status, order.method).includes(status)) return false;
      const at = nowLocalIso();
      setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== id) return o;
        const sync = FULFILLMENT_SYNC[status];
        return {
          ...o,
          status,
          history: [...o.history, { status, at, by, note }],
          fulfillment: sync ? { ...o.fulfillment, status: sync(o.method === 'ambil_sendiri') } : o.fulfillment
        };
      })
      );
      logAudit({ user: by, action: 'Status pesanan diubah', record: id, prev: ORDER_STATUS_META[order.status].label, next: ORDER_STATUS_META[status].label });
      return true;
    },
    [orders, setOrders, logAudit]
  );

  const addInternalNote = useCallback(
    (id: string, text: string, by: string) => {
      setOrders((prev) => prev.map((o) => o.id === id ? { ...o, internalNotes: [...o.internalNotes, { at: nowLocalIso(), by, text }] } : o));
    },
    [setOrders]
  );

  const updateOrderDetails = useCallback(
    (id: string, patch: OrderDetailsPatch, by: string) => {
      setOrders((prev) => prev.map((o) => o.id === id ? { ...o, ...patch } : o));
      logAudit({ user: by, action: 'Detail pesanan diperbarui', record: id });
    },
    [setOrders, logAudit]
  );

  const updateFulfillment = useCallback(
    (id: string, patch: Partial<Fulfillment>, by: string) => {
      const order = orders.find((o) => o.id === id);
      setOrders((prev) => prev.map((o) => o.id === id ? { ...o, fulfillment: { ...o.fulfillment, ...patch } } : o));
      if (order && patch.status && patch.status !== order.fulfillment.status) {
        logAudit({ user: by, action: 'Status pengiriman diubah', record: id, prev: FULFILLMENT_STATUS_META[order.fulfillment.status].label, next: FULFILLMENT_STATUS_META[patch.status].label });
      } else {
        logAudit({ user: by, action: 'Detail pengiriman diperbarui', record: id });
      }
    },
    [orders, setOrders, logAudit]
  );

  const setMethodEnabled = useCallback(
    (id: FulfillmentMethodId, enabled: boolean, by: string) => {
      setMethods((prev) => prev.map((m) => m.id === id ? { ...m, enabled } : m));
      logAudit({ user: by, action: enabled ? 'Metode penerimaan diaktifkan' : 'Metode penerimaan dinonaktifkan', record: id });
    },
    [setMethods, logAudit]
  );

  const updateSettings = useCallback(
    (patch: Partial<StoreSettings>, by: string) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      logAudit({ user: by, action: 'Pengaturan operasional diubah', record: 'Pengaturan toko' });
    },
    [setSettings, logAudit]
  );

  const resetDemo = useCallback(() => {
    setProducts(seedProducts());
    setOrders(sampleOrders);
    setMethods(fulfillmentMethods);
    setSettings(defaultSettings);
    setAudit(sampleAudit);
  }, [setProducts, setOrders, setMethods, setSettings, setAudit]);

  const value = useMemo<StoreValue>(
    () => ({
      products,
      updateProduct,
      orders,
      addOrder,
      updateOrderStatus,
      addInternalNote,
      updateOrderDetails,
      updateFulfillment,
      methods,
      setMethodEnabled,
      settings,
      updateSettings,
      audit,
      logAudit,
      resetDemo
    }),
    [products, updateProduct, orders, addOrder, updateOrderStatus, addInternalNote, updateOrderDetails, updateFulfillment, methods, setMethodEnabled, settings, updateSettings, audit, logAudit, resetDemo]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

export function orderSubtotal(order: Pick<Order, 'items'>): number {
  return order.items.reduce((s, i) => s + i.price * i.quantity, 0);
}

export function orderItemCount(order: Pick<Order, 'items'>): number {
  return order.items.reduce((s, i) => s + i.quantity, 0);
}
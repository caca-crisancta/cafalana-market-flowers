import type { CategorySlug, CustomizationEntry } from './catalog';

export type OrderStatus =
'pesanan_masuk' |
'menunggu_konfirmasi' |
'menunggu_pembayaran' |
'pembayaran_dikonfirmasi' |
'sedang_disiapkan' |
'siap_diambil' |
'menunggu_kurir' |
'dalam_pengiriman' |
'selesai' |
'dibatalkan';

export type FulfillmentMethodId = 'kurir_toko' | 'gojek' | 'grab' | 'spx' | 'ambil_sendiri';

export interface FulfillmentMethod {
  id: FulfillmentMethodId;
  label: string;
  customerLabel: string;
  description: string;
  enabled: boolean;
  thirdParty: boolean;
}

export type FulfillmentStatus =
'belum_dijadwalkan' |
'menunggu_konfirmasi' |
'menunggu_kurir' |
'siap_diambil' |
'dalam_pengiriman' |
'sudah_diambil' |
'terkirim' |
'tertunda';

export interface OrderItem {
  productId: string;
  name: string;
  category: CategorySlug;
  price: number;
  quantity: number;
  customization: CustomizationEntry[];
}

export interface StatusEvent {
  status: OrderStatus;
  at: string;
  by: string;
  note?: string;
}

export interface InternalNote {
  at: string;
  by: string;
  text: string;
}

export interface Fulfillment {
  status: FulfillmentStatus;
  courierName?: string;
  plannedTime?: string;
  bookingRef?: string;
  fee?: number | null;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  source: 'website' | 'whatsapp' | 'contoh';
  customerName: string;
  customerPhone: string;
  recipientName?: string;
  items: OrderItem[];
  method: FulfillmentMethodId;
  address?: string;
  requestedDate?: string;
  requestedTime?: string;
  cardMessage?: string;
  notes?: string;
  status: OrderStatus;
  history: StatusEvent[];
  internalNotes: InternalNote[];
  fulfillment: Fulfillment;
}
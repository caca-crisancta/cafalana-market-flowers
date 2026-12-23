import type { FulfillmentMethodId, FulfillmentStatus, OrderStatus } from '../types/orders';
import type { ProcurementStatus, PurchaseOrderStatus, ApprovalStatus, RevenuePaymentStatus, EmploymentStatus } from '../types/business';
import type { StatusMeta } from '../types/ui';

export const ORDER_STATUS_META: Record<OrderStatus, StatusMeta> = {
  pesanan_masuk: { label: 'Pesanan Masuk', tone: 'brand' },
  menunggu_konfirmasi: { label: 'Menunggu Konfirmasi', tone: 'warning' },
  menunggu_pembayaran: { label: 'Menunggu Pembayaran', tone: 'warning' },
  pembayaran_dikonfirmasi: { label: 'Pembayaran Dikonfirmasi', tone: 'info' },
  sedang_disiapkan: { label: 'Sedang Disiapkan', tone: 'info' },
  siap_diambil: { label: 'Siap Diambil', tone: 'brand' },
  menunggu_kurir: { label: 'Menunggu Kurir', tone: 'warning' },
  dalam_pengiriman: { label: 'Dalam Pengiriman', tone: 'info' },
  selesai: { label: 'Selesai', tone: 'success' },
  dibatalkan: { label: 'Dibatalkan', tone: 'danger' }
};

export const ORDER_STATUSES = Object.keys(ORDER_STATUS_META) as OrderStatus[];

const TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  pesanan_masuk: ['menunggu_konfirmasi', 'dibatalkan'],
  menunggu_konfirmasi: ['menunggu_pembayaran', 'dibatalkan'],
  menunggu_pembayaran: ['pembayaran_dikonfirmasi', 'dibatalkan'],
  pembayaran_dikonfirmasi: ['sedang_disiapkan', 'dibatalkan'],
  sedang_disiapkan: ['siap_diambil', 'menunggu_kurir', 'dibatalkan'],
  siap_diambil: ['selesai', 'dibatalkan'],
  menunggu_kurir: ['dalam_pengiriman', 'dibatalkan'],
  dalam_pengiriman: ['selesai'],
  selesai: [],
  dibatalkan: []
};

export function nextOrderStatuses(status: OrderStatus, method: FulfillmentMethodId): OrderStatus[] {
  return TRANSITIONS[status].filter((s) => {
    if (s === 'siap_diambil') return method === 'ambil_sendiri';
    if (s === 'menunggu_kurir') return method !== 'ambil_sendiri';
    return true;
  });
}

export const CRITICAL_ORDER_STATUSES: OrderStatus[] = ['pembayaran_dikonfirmasi', 'selesai', 'dibatalkan'];

export const ACTIVE_ORDER_STATUSES: OrderStatus[] = [
'pesanan_masuk',
'menunggu_konfirmasi',
'menunggu_pembayaran',
'pembayaran_dikonfirmasi',
'sedang_disiapkan',
'siap_diambil',
'menunggu_kurir',
'dalam_pengiriman'];


export const FULFILLMENT_STATUS_META: Record<FulfillmentStatus, StatusMeta> = {
  belum_dijadwalkan: { label: 'Belum Dijadwalkan', tone: 'neutral' },
  menunggu_konfirmasi: { label: 'Menunggu Konfirmasi', tone: 'warning' },
  menunggu_kurir: { label: 'Menunggu Kurir', tone: 'warning' },
  siap_diambil: { label: 'Siap Diambil', tone: 'brand' },
  dalam_pengiriman: { label: 'Dalam Pengiriman', tone: 'info' },
  sudah_diambil: { label: 'Sudah Diambil', tone: 'success' },
  terkirim: { label: 'Terkirim', tone: 'success' },
  tertunda: { label: 'Tertunda', tone: 'danger' }
};

export const PROCUREMENT_STATUS_META: Record<ProcurementStatus, StatusMeta> = {
  draft: { label: 'Draft', tone: 'neutral' },
  menunggu_persetujuan: { label: 'Menunggu Persetujuan', tone: 'warning' },
  disetujui: { label: 'Disetujui', tone: 'info' },
  ditolak: { label: 'Ditolak', tone: 'danger' },
  po_dibuat: { label: 'Pesanan Pembelian Dibuat', tone: 'brand' },
  sebagian_diterima: { label: 'Sebagian Diterima', tone: 'warning' },
  diterima_lengkap: { label: 'Diterima Lengkap', tone: 'info' },
  selesai: { label: 'Selesai', tone: 'success' },
  dibatalkan: { label: 'Dibatalkan', tone: 'danger' }
};

export const PO_STATUS_META: Record<PurchaseOrderStatus, StatusMeta> = {
  dipesan: { label: 'Dipesan', tone: 'brand' },
  sebagian_diterima: { label: 'Sebagian Diterima', tone: 'warning' },
  diterima_lengkap: { label: 'Diterima Lengkap', tone: 'info' },
  selesai: { label: 'Selesai', tone: 'success' },
  dibatalkan: { label: 'Dibatalkan', tone: 'danger' }
};

export const APPROVAL_META: Record<ApprovalStatus, StatusMeta> = {
  menunggu: { label: 'Menunggu Persetujuan', tone: 'warning' },
  disetujui: { label: 'Disetujui', tone: 'success' },
  ditolak: { label: 'Ditolak', tone: 'danger' }
};

export const PAYMENT_META: Record<RevenuePaymentStatus, StatusMeta> = {
  dikonfirmasi: { label: 'Dikonfirmasi', tone: 'success' },
  sebagian: { label: 'Sebagian', tone: 'warning' },
  menunggu: { label: 'Belum Dibayar', tone: 'danger' }
};

export const EMPLOYMENT_META: Record<EmploymentStatus, StatusMeta> = {
  aktif: { label: 'Aktif', tone: 'success' },
  kontrak: { label: 'Kontrak', tone: 'info' },
  cuti: { label: 'Cuti', tone: 'warning' },
  nonaktif: { label: 'Nonaktif', tone: 'neutral' }
};
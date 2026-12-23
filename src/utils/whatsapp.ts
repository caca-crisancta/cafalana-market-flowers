import type { CartItem } from '../types/catalog';
import { formatRupiah } from './currency';

export const WA_NUMBER = '6281973863407';
export const WA_DISPLAY = '081973863407';

export function waLink(message?: string): string {
  const base = `https://wa.me/${WA_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const INQUIRY_MESSAGE =
'Halo Cafalana Market Flowers! 🌸\n\nSaya ingin bertanya tentang rangkaian bunga. Mohon informasinya, terima kasih.';

export function normalizePhone(phone: string): string | null {
  const digits = phone.replace(/\D/g, '');
  let normalized = digits;
  if (digits.startsWith('0')) normalized = `62${digits.slice(1)}`;else
  if (digits.startsWith('8')) normalized = `62${digits}`;
  if (!normalized.startsWith('62') || normalized.length < 10 || normalized.length > 15) return null;
  return normalized;
}

export function isValidPhone(phone: string): boolean {
  return normalizePhone(phone) !== null;
}

export function customerWaLink(phone: string, message?: string): string | null {
  const normalized = normalizePhone(phone);
  if (!normalized) return null;
  return `https://wa.me/${normalized}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export interface OrderMessageInput {
  customerName: string;
  customerPhone: string;
  recipientName?: string;
  methodLabel: string;
  isDelivery: boolean;
  address?: string;
  date?: string;
  time?: string;
  cardMessage?: string;
  notes?: string;
  items: CartItem[];
  subtotal: number;
  categoryName: (slug: CartItem['category']) => string;
}

export function buildOrderMessage(input: OrderMessageInput): string {
  const lines: string[] = [];
  lines.push('Halo Cafalana Market Flowers! 🌸', '', 'Saya ingin memesan bunga dengan detail berikut.', '');
  lines.push('DATA PEMESAN', `Nama: ${input.customerName}`, `Nomor WhatsApp: ${input.customerPhone}`);
  if (input.recipientName) lines.push(`Nama penerima: ${input.recipientName}`);
  lines.push('', 'METODE PENERIMAAN', `Metode: ${input.methodLabel}`);
  lines.push(`Alamat: ${input.isDelivery ? input.address || '-' : 'Ambil di toko'}`);
  lines.push(`Tanggal kebutuhan: ${input.date || '-'}`, `Waktu kebutuhan: ${input.time || '-'}`, '');
  lines.push('DETAIL PESANAN');
  input.items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name}`);
    lines.push(`   Kategori: ${input.categoryName(item.category)}`);
    lines.push(`   Harga satuan: ${formatRupiah(item.price)}`);
    lines.push(`   Jumlah: ${item.quantity}`);
    lines.push(`   Subtotal: ${formatRupiah(item.price * item.quantity)}`);
    item.customization.forEach((c) => lines.push(`   ${c.label}: ${c.value}`));
  });
  if (input.cardMessage) lines.push('', `Pesan kartu ucapan: ${input.cardMessage}`);
  lines.push('', 'RINGKASAN', `Subtotal produk: ${formatRupiah(input.subtotal)}`);
  lines.push('Biaya pengiriman: Mohon konfirmasi jika berlaku.', 'Total akhir: Mohon konfirmasi.', '');
  lines.push('Catatan tambahan:', input.notes || '-', '');
  lines.push('Mohon konfirmasi ketersediaan produk, biaya pengiriman, total pembayaran, dan detail pemesanan.', '');
  lines.push('Terima kasih! 💐');
  return lines.join('\n');
}
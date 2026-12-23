import type { AuditEvent, BusinessSettings, DailyReport } from '../types/business';

// DATA DEMO
export const sampleDailyReports: DailyReport[] = [
{ id: 'DR-2610-20', date: '2026-10-20', issues: 'Satu pesanan Grab tertunda karena hujan deras.', actions: 'Pelanggan dihubungi dan jadwal digeser 45 menit.', staff: 'Nadia Putri, Agus Setiawan', notes: 'Stok lavender kering menipis.', createdBy: 'Raka Pratama', updatedAt: '2026-10-20T18:00:00' },
{ id: 'DR-2610-19', date: '2026-10-19', issues: 'Tidak ada kendala berarti.', actions: '—', staff: 'Nadia Putri, Sinta Ramadhani', notes: 'Pesanan wisuda meningkat.', createdBy: 'Raka Pratama', updatedAt: '2026-10-19T18:10:00' },
{ id: 'DR-2610-18', date: '2026-10-18', issues: 'Kertas wrapping lavender baru diterima 60 dari 100 lembar.', actions: 'Pemasok mengonfirmasi sisa pengiriman.', staff: 'Laras Anindya', notes: '', createdBy: 'Raka Pratama', updatedAt: '2026-10-18T17:45:00' }];


export const sampleAudit: AuditEvent[] = [
{ id: 'AUD-0012', at: '2026-10-21T09:20:00', user: 'Nadia Putri', action: 'Status pesanan diubah', record: 'CMF-2610-0147', prev: 'Pesanan Masuk', next: 'Menunggu Konfirmasi' },
{ id: 'AUD-0011', at: '2026-10-21T08:25:00', user: 'Nadia Putri', action: 'Pembayaran dikonfirmasi', record: 'CMF-2610-0145', prev: 'Menunggu Pembayaran', next: 'Pembayaran Dikonfirmasi' },
{ id: 'AUD-0010', at: '2026-10-21T08:10:00', user: 'Raka Pratama', action: 'Pengeluaran dicatat', record: 'EXP-2610-09', next: 'Rp1.450.000' },
{ id: 'AUD-0009', at: '2026-10-20T15:40:00', user: 'Nadia Putri', action: 'Harga produk diubah', record: 'PRD-RMN-05', prev: 'Rp495.000', next: 'Rp525.000' },
{ id: 'AUD-0008', at: '2026-10-19T10:00:00', user: 'Owner Cafalana', action: 'Pengadaan disetujui', record: 'PR-2610-05' },
{ id: 'AUD-0007', at: '2026-10-18T11:00:00', user: 'Laras Anindya', action: 'Penerimaan barang dicatat', record: 'PO-2610-03', next: '60 lembar diterima' },
{ id: 'AUD-0006', at: '2026-10-17T08:00:00', user: 'Raka Pratama', action: 'Pesanan pembelian dibuat', record: 'PO-2610-04' },
{ id: 'AUD-0005', at: '2026-10-16T09:30:00', user: 'Raka Pratama', action: 'Data karyawan diperbarui', record: 'EMP-006', prev: 'Aktif', next: 'Cuti' },
{ id: 'AUD-0004', at: '2026-10-15T14:00:00', user: 'Raka Pratama', action: 'Data pemasok diperbarui', record: 'SUP-006', prev: 'Aktif', next: 'Evaluasi' },
{ id: 'AUD-0003', at: '2026-10-12T10:00:00', user: 'Owner Cafalana', action: 'Akses pengguna diubah', record: 'USR-004', prev: 'Aktif', next: 'Nonaktif' }];


export const defaultBusinessSettings: BusinessSettings = {
  businessName: 'Cafalana Market Flowers',
  revenueBasis: 'kas',
  expenseCategories: ['Pengadaan Bunga', 'Kemasan', 'Kurir & Pengiriman', 'Perlengkapan Operasional', 'Karyawan', 'Utilitas', 'Pemasaran', 'Lainnya'],
  revenueCategories: ['Penjualan Buket', 'Penjualan Bunga Papan', 'Penjualan Standing Flower', 'Penjualan Rangkaian Meja', 'Pesanan Acara', 'Lainnya'],
  accountingSetupComplete: false
};
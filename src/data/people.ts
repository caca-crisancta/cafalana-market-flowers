import type { AccessUser, Employee, Supplier } from '../types/business';

// DATA DEMO — fictional employees. No salary or sensitive personal data is stored.
export const sampleEmployees: Employee[] = [
{ id: 'EMP-001', name: 'Nadia Putri', position: 'Admin Pesanan', department: 'Operasional', status: 'aktif', startDate: '2024-03-01', phone: '0812-0000-1001', email: 'admin@cafalana.demo', schedule: 'Senin–Sabtu, 08.00–16.00', responsibilities: ['Pesanan online', 'Harga produk'] },
{ id: 'EMP-002', name: 'Raka Pratama', position: 'Manager Operasional', department: 'Manajemen', status: 'aktif', startDate: '2023-06-12', phone: '0812-0000-1002', email: 'manager@cafalana.demo', schedule: 'Senin–Jumat, 09.00–17.00', responsibilities: ['Keuangan', 'Pengadaan', 'Laporan'] },
{ id: 'EMP-003', name: 'Sinta Ramadhani', position: 'Senior Florist', department: 'Floral Design', status: 'aktif', startDate: '2023-08-01', phone: '0812-0000-1003', schedule: 'Senin–Sabtu, 07.00–15.00', responsibilities: ['Bunga papan', 'Standing flower'] },
{ id: 'EMP-004', name: 'Wulan Safitri', position: 'Florist', department: 'Floral Design', status: 'kontrak', startDate: '2025-02-10', phone: '0812-0000-1004', schedule: 'Selasa–Minggu, 09.00–17.00', responsibilities: ['Buket', 'Rangkaian meja'] },
{ id: 'EMP-005', name: 'Agus Setiawan', position: 'Kurir Toko', department: 'Pengiriman', status: 'aktif', startDate: '2024-01-15', phone: '0812-0000-1005', schedule: 'Senin–Sabtu, 07.00–15.00', responsibilities: ['Pengiriman kurir toko'] },
{ id: 'EMP-006', name: 'Bayu Kurniawan', position: 'Kurir Toko', department: 'Pengiriman', status: 'cuti', startDate: '2024-09-02', phone: '0812-0000-1006', responsibilities: ['Pengiriman kurir toko'], notes: 'Cuti hingga 25 Okt 2026.' },
{ id: 'EMP-007', name: 'Laras Anindya', position: 'Staf Gudang & Pengadaan', department: 'Operasional', status: 'aktif', startDate: '2024-05-20', phone: '0812-0000-1007', responsibilities: ['Penerimaan barang', 'Persediaan'] },
{ id: 'EMP-008', name: 'Dewi Kartika', position: 'Florist', department: 'Floral Design', status: 'nonaktif', startDate: '2023-11-01', phone: '0812-0000-1008', responsibilities: [] }];


// DATA CONTOH — replace with real supplier records. These are placeholders, not real businesses.
export const sampleSuppliers: Supplier[] = [
{ id: 'SUP-001', name: 'Pemasok Bunga Segar A (contoh)', contactPerson: 'Kontak Pemasok A', phone: '0812-0000-2001', categories: ['Bunga segar'], leadTimeDays: 2, paymentTerms: 'Isi sesuai kesepakatan', status: 'aktif', notes: 'Data contoh — ganti dengan data pemasok asli.' },
{ id: 'SUP-002', name: 'Pemasok Bunga Segar B (contoh)', contactPerson: 'Kontak Pemasok B', phone: '0812-0000-2002', categories: ['Bunga segar'], leadTimeDays: 2, paymentTerms: 'Isi sesuai kesepakatan', status: 'aktif' },
{ id: 'SUP-003', name: 'Pemasok Kemasan & Pita (contoh)', contactPerson: 'Kontak Pemasok C', phone: '0812-0000-2003', categories: ['Kertas wrapping', 'Pita', 'Kemasan'], leadTimeDays: 3, status: 'aktif' },
{ id: 'SUP-004', name: 'Pemasok Balon (contoh)', contactPerson: 'Kontak Pemasok D', phone: '0812-0000-2004', categories: ['Balon'], leadTimeDays: 3, status: 'aktif' },
{ id: 'SUP-005', name: 'Pemasok Perlengkapan Floral (contoh)', contactPerson: 'Kontak Pemasok E', phone: '0812-0000-2005', categories: ['Floral foam', 'Bahan pendukung'], leadTimeDays: 4, status: 'aktif' },
{ id: 'SUP-006', name: 'Pemasok Bunga Artificial (contoh)', contactPerson: 'Kontak Pemasok F', phone: '0812-0000-2006', categories: ['Bunga artificial'], leadTimeDays: 5, status: 'evaluasi' }];


export const sampleAccessUsers: AccessUser[] = [
{ id: 'USR-001', name: 'Nadia Putri', email: 'admin@cafalana.demo', role: 'admin', active: true, lastLogin: '2026-10-21T07:50:00' },
{ id: 'USR-002', name: 'Raka Pratama', email: 'manager@cafalana.demo', role: 'manager', active: true, lastLogin: '2026-10-21T08:30:00' },
{ id: 'USR-003', name: 'Owner Cafalana', email: 'owner@cafalana.demo', role: 'owner', active: true, lastLogin: '2026-10-20T19:00:00' },
{ id: 'USR-004', name: 'Laras Anindya', email: 'gudang@cafalana.demo', role: 'admin', active: false }];
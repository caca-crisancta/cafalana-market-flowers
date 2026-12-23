import type { InventoryItem } from '../types/business';

// DATA DEMO — recorded stock is entered manually; freshness and real-time stock are NOT monitored automatically.
export const sampleInventory: InventoryItem[] = [
{ id: 'INV-001', name: 'Mawar pink', category: 'Bunga segar', unit: 'tangkai', stock: 120, minStock: 80, updatedAt: '2026-10-20T17:00:00', lastReceivedAt: '2026-10-04', supplierId: 'SUP-001' },
{ id: 'INV-002', name: 'Mawar merah', category: 'Bunga segar', unit: 'tangkai', stock: 45, minStock: 60, updatedAt: '2026-10-20T17:00:00', lastReceivedAt: '2026-10-01', supplierId: 'SUP-001' },
{ id: 'INV-003', name: 'Krisan putih', category: 'Bunga segar', unit: 'tangkai', stock: 130, minStock: 50, updatedAt: '2026-10-20T17:00:00', lastReceivedAt: '2026-10-13', supplierId: 'SUP-002' },
{ id: 'INV-004', name: 'Lily putih', category: 'Bunga segar', unit: 'tangkai', stock: 18, minStock: 20, updatedAt: '2026-10-20T17:00:00', supplierId: 'SUP-002' },
{ id: 'INV-005', name: 'Baby breath', category: 'Bunga segar', unit: 'ikat', stock: 25, minStock: 15, updatedAt: '2026-10-20T17:00:00', supplierId: 'SUP-002' },
{ id: 'INV-006', name: 'Lavender kering', category: 'Bunga segar', unit: 'ikat', stock: 8, minStock: 20, updatedAt: '2026-10-19T17:00:00', supplierId: 'SUP-001' },
{ id: 'INV-007', name: 'Peony artificial', category: 'Bunga artificial', unit: 'tangkai', stock: 34, minStock: 20, updatedAt: '2026-10-15T17:00:00', supplierId: 'SUP-006' },
{ id: 'INV-008', name: 'Mawar artificial', category: 'Bunga artificial', unit: 'tangkai', stock: 60, minStock: 30, updatedAt: '2026-10-15T17:00:00', supplierId: 'SUP-006' },
{ id: 'INV-009', name: 'Kertas wrapping lavender', category: 'Kertas wrapping', unit: 'lembar', stock: 75, minStock: 50, updatedAt: '2026-10-18T11:00:00', lastReceivedAt: '2026-10-18', supplierId: 'SUP-003' },
{ id: 'INV-010', name: 'Kertas wrapping ivory', category: 'Kertas wrapping', unit: 'lembar', stock: 40, minStock: 50, updatedAt: '2026-10-18T11:00:00', supplierId: 'SUP-003' },
{ id: 'INV-011', name: 'Pita satin', category: 'Pita', unit: 'roll', stock: 12, minStock: 10, updatedAt: '2026-10-17T17:00:00', supplierId: 'SUP-003' },
{ id: 'INV-012', name: 'Balon latex pastel', category: 'Balon', unit: 'pcs', stock: 150, minStock: 100, updatedAt: '2026-10-16T17:00:00', supplierId: 'SUP-004' },
{ id: 'INV-013', name: 'Floral foam', category: 'Floral foam', unit: 'blok', stock: 14, minStock: 20, updatedAt: '2026-10-18T17:00:00', supplierId: 'SUP-005' },
{ id: 'INV-014', name: 'Kotak bunga', category: 'Kemasan', unit: 'pcs', stock: 22, minStock: null, updatedAt: '2026-10-12T17:00:00', notes: 'Batas minimum belum diatur.' },
{ id: 'INV-015', name: 'Rangka bunga papan', category: 'Bahan pendukung', unit: 'unit', stock: 9, minStock: 5, updatedAt: '2026-10-20T17:00:00' }];
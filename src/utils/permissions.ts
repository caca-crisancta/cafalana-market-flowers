import type { Portal, Role } from '../types/auth';

export type Permission =
'orders.view' |
'orders.update' |
'products.manage' |
'fulfillment.manage' |
'ops.settings' |
'finance.view' |
'expenses.manage' |
'expenses.approve' |
'procurement.manage' |
'procurement.approve' |
'inventory.manage' |
'employees.manage' |
'suppliers.manage' |
'reports.view' |
'reports.manage' |
'sheets.view' |
'sheets.manage' |
'users.manage' |
'audit.view' |
'settings.business';

const ADMIN: Permission[] = [
  'orders.view',
  'orders.update',
  'products.manage',
  'fulfillment.manage',
  'ops.settings'
];

const MANAGER: Permission[] = [
  ...ADMIN,

  'finance.view',
  'expenses.manage',
  'procurement.manage',
  'procurement.approve',
  'inventory.manage',
  'employees.manage',
  'suppliers.manage',
  'reports.view',
  'reports.manage',
  'sheets.view',
  'users.manage'
];

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: ADMIN,

  manager: MANAGER,

  owner: [
    ...MANAGER,

    'expenses.approve',
    'sheets.manage',
    'audit.view',
    'settings.business'
  ]
};

export function can(role: Role | undefined, permission: Permission): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role].includes(permission);
}

export function permissionsFor(role: Role): Permission[] {
  return ROLE_PERMISSIONS[role];
}

// Daftar role yang boleh masuk ke setiap area dashboard.
// Admin: semua role dapat membuka area Admin; Manager: Manager dan Owner; Owner: Owner saja.
export const PORTAL_ROLES: Record<Portal, Role[]> = {
  admin: ['admin', 'manager', 'owner'],
  manager: ['manager', 'owner'],
  owner: ['owner']
};

export const PERMISSION_LABEL: Record<Permission, string> = {
  'orders.view': 'Melihat pesanan online',
  'orders.update': 'Memperbarui status & detail pesanan',
  'products.manage': 'Mengelola harga & informasi produk',
  'fulfillment.manage': 'Mengelola pengiriman & pengambilan',
  'ops.settings': 'Pengaturan operasional toko',
  'finance.view': 'Melihat laporan keuangan',
  'expenses.manage': 'Mencatat & meninjau pengeluaran',
  'expenses.approve': 'Menyetujui pengeluaran',
  'procurement.manage': 'Mengelola pengadaan barang',
  'procurement.approve': 'Menyetujui permintaan pengadaan',
  'inventory.manage': 'Mengelola persediaan',
  'employees.manage': 'Mengelola data karyawan',
  'suppliers.manage': 'Mengelola data pemasok',
  'reports.view': 'Melihat laporan operasional',
  'reports.manage': 'Membuat & mengedit laporan',
  'sheets.view': 'Melihat integrasi Google Sheets',
  'sheets.manage': 'Mengatur integrasi Google Sheets',
  'users.manage': 'Mengelola pengguna & peran',
  'audit.view': 'Melihat log aktivitas',
  'settings.business': 'Mengubah pengaturan bisnis'
};

export const ROLE_LABEL: Record<Role, string> = {
  admin: 'Admin',
  manager: 'Manager',
  owner: 'Owner'
};
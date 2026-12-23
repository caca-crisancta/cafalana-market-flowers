import {
  BarChart3Icon,
  BoxesIcon,
  CalendarDaysIcon,
  CalendarRangeIcon,
  ClipboardListIcon,
  FileSpreadsheetIcon,
  HistoryIcon,
  InboxIcon,
  LayoutDashboardIcon,
  ReceiptIcon,
  SettingsIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  TagIcon,
  TruckIcon,
  UserCircleIcon,
  UsersIcon,
  WalletIcon,
  BuildingIcon,
  ScrollTextIcon,
  type LucideIcon } from
'lucide-react';
import type { Permission } from '../utils/permissions';

export interface DashNavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  permission: Permission;
  end?: boolean;
}

export const adminNav: DashNavItem[] = [
{ label: 'Dashboard', to: '/admin', icon: LayoutDashboardIcon, permission: 'orders.view', end: true },
{ label: 'Pesanan Masuk', to: '/admin/pesanan-masuk', icon: InboxIcon, permission: 'orders.view' },
{ label: 'Semua Pesanan', to: '/admin/pesanan', icon: ClipboardListIcon, permission: 'orders.view' },
{ label: 'Produk & Harga', to: '/admin/produk', icon: TagIcon, permission: 'products.manage' },
{ label: 'Pengiriman & Pengambilan', to: '/admin/pengiriman', icon: TruckIcon, permission: 'fulfillment.manage' },
{ label: 'Riwayat Pesanan', to: '/admin/riwayat', icon: HistoryIcon, permission: 'orders.view' },
{ label: 'Pengaturan Operasional', to: '/admin/pengaturan', icon: SettingsIcon, permission: 'ops.settings' },
{ label: 'Profil', to: '/admin/profil', icon: UserCircleIcon, permission: 'orders.view' }];


export const managerNav: DashNavItem[] = [
  {
    label: 'Dashboard Manager',
    to: '/manager',
    icon: LayoutDashboardIcon,
    permission: 'finance.view',
    end: true
  },
  {
    label: 'Pesanan Online',
    to: '/manager/pesanan',
    icon: ShoppingCartIcon,
    permission: 'orders.view'
  },
  {
    label: 'Keuangan',
    to: '/manager/keuangan',
    icon: WalletIcon,
    permission: 'finance.view'
  },
  {
    label: 'Pengeluaran',
    to: '/manager/pengeluaran',
    icon: ReceiptIcon,
    permission: 'expenses.manage'
  },
  {
    label: 'Pengadaan Barang',
    to: '/manager/pengadaan',
    icon: ClipboardListIcon,
    permission: 'procurement.manage'
  },
  {
    label: 'Persediaan',
    to: '/manager/persediaan',
    icon: BoxesIcon,
    permission: 'inventory.manage'
  },
  {
    label: 'Karyawan',
    to: '/manager/karyawan',
    icon: UsersIcon,
    permission: 'employees.manage'
  },
  {
    label: 'Laporan Harian',
    to: '/manager/laporan-harian',
    icon: CalendarDaysIcon,
    permission: 'reports.view'
  },
  {
    label: 'Laporan Bulanan',
    to: '/manager/laporan-bulanan',
    icon: CalendarRangeIcon,
    permission: 'reports.view'
  },
  {
    label: 'Pemasok',
    to: '/manager/pemasok',
    icon: BuildingIcon,
    permission: 'suppliers.manage'
  },
  {
    label: 'Google Sheets',
    to: '/manager/google-sheets',
    icon: FileSpreadsheetIcon,
    permission: 'sheets.view'
  },
  {
    label: 'Pengguna & Akses',
    to: '/manager/pengguna',
    icon: ShieldCheckIcon,
    permission: 'users.manage'
  }
];

export const ownerNav: DashNavItem[] = [
  {
    label: 'Dashboard Owner',
    to: '/owner',
    icon: LayoutDashboardIcon,
    permission: 'finance.view',
    end: true
  },
  {
    label: 'Pesanan Online',
    to: '/manager/pesanan',
    icon: ShoppingCartIcon,
    permission: 'orders.view'
  },
  {
    label: 'Keuangan',
    to: '/manager/keuangan',
    icon: WalletIcon,
    permission: 'finance.view'
  },
  {
    label: 'Pengeluaran',
    to: '/manager/pengeluaran',
    icon: ReceiptIcon,
    permission: 'expenses.manage'
  },
  {
    label: 'Pengadaan Barang',
    to: '/manager/pengadaan',
    icon: ClipboardListIcon,
    permission: 'procurement.manage'
  },
  {
    label: 'Persediaan',
    to: '/manager/persediaan',
    icon: BoxesIcon,
    permission: 'inventory.manage'
  },
  {
    label: 'Karyawan',
    to: '/manager/karyawan',
    icon: UsersIcon,
    permission: 'employees.manage'
  },
  {
    label: 'Laporan Harian',
    to: '/manager/laporan-harian',
    icon: CalendarDaysIcon,
    permission: 'reports.view'
  },
  {
    label: 'Laporan Bulanan',
    to: '/manager/laporan-bulanan',
    icon: CalendarRangeIcon,
    permission: 'reports.view'
  },
  {
    label: 'Pemasok',
    to: '/manager/pemasok',
    icon: BuildingIcon,
    permission: 'suppliers.manage'
  },
  {
    label: 'Google Sheets',
    to: '/manager/google-sheets',
    icon: FileSpreadsheetIcon,
    permission: 'sheets.view'
  },
  {
    label: 'Pengguna & Akses',
    to: '/manager/pengguna',
    icon: ShieldCheckIcon,
    permission: 'users.manage'
  },
  {
    label: 'Log Aktivitas',
    to: '/owner/audit',
    icon: ScrollTextIcon,
    permission: 'audit.view'
  },
  {
    label: 'Pengaturan Bisnis',
    to: '/owner/pengaturan',
    icon: SettingsIcon,
    permission: 'settings.business'
  }
];

export const chartIcon = BarChart3Icon;
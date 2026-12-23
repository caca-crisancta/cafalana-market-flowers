export type RevenuePaymentStatus = 'dikonfirmasi' | 'sebagian' | 'menunggu';

export interface RevenueRecord {
  id: string;
  date: string;
  orderId?: string;
  category: string;
  description: string;
  amount: number;
  paidAmount: number;
  paymentMethod: string;
  paymentStatus: RevenuePaymentStatus;
  recordedBy: string;
}

export type ApprovalStatus = 'menunggu' | 'disetujui' | 'ditolak';

export interface ExpenseRecord {
  id: string;
  date: string;
  category: string;
  description: string;
  supplierId?: string;
  amount: number;
  paymentMethod: string;
  receiptName?: string;
  approval: ApprovalStatus;
  recordedBy: string;
  notes?: string;
  poNumber?: string;
}

export type ProcurementStatus =
'draft' |
'menunggu_persetujuan' |
'disetujui' |
'ditolak' |
'po_dibuat' |
'sebagian_diterima' |
'diterima_lengkap' |
'selesai' |
'dibatalkan';

export interface ProcurementHistory {
  at: string;
  by: string;
  action: string;
}

export interface ProcurementRequest {
  id: string;
  date: string;
  requestedBy: string;
  itemName: string;
  itemCategory: string;
  quantity: number;
  unit: string;
  estUnitCost: number;
  supplierId: string;
  requiredDate: string;
  priority: 'rendah' | 'sedang' | 'tinggi';
  reason: string;
  notes?: string;
  status: ProcurementStatus;
  poNumber?: string;
  history: ProcurementHistory[];
}

export type PurchaseOrderStatus = 'dipesan' | 'sebagian_diterima' | 'diterima_lengkap' | 'selesai' | 'dibatalkan';

export interface PurchaseOrder {
  number: string;
  requestId: string;
  supplierId: string;
  orderDate: string;
  expectedDate: string;
  itemName: string;
  quantity: number;
  unit: string;
  agreedPrice: number;
  receivedQty: number;
  status: PurchaseOrderStatus;
  expenseId?: string;
  notes?: string;
}

export interface GoodsReceipt {
  id: string;
  poNumber: string;
  date: string;
  itemName: string;
  orderedQty: number;
  receivedQty: number;
  rejectedQty: number;
  deliveryNote: string;
  receivedBy: string;
  notes?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  stock: number;
  minStock: number | null;
  updatedAt: string;
  lastReceivedAt?: string;
  supplierId?: string;
  notes?: string;
}

export interface StockAdjustment {
  id: string;
  itemId: string;
  at: string;
  delta: number;
  reason: string;
  by: string;
}

export type EmploymentStatus = 'aktif' | 'kontrak' | 'cuti' | 'nonaktif';

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  status: EmploymentStatus;
  startDate: string;
  phone: string;
  email?: string;
  schedule?: string;
  responsibilities: string[];
  notes?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email?: string;
  address?: string;
  categories: string[];
  leadTimeDays?: number;
  paymentTerms?: string;
  status: 'aktif' | 'evaluasi' | 'nonaktif';
  notes?: string;
}

export interface DailyReport {
  id: string;
  date: string;
  issues: string;
  actions: string;
  staff: string;
  notes: string;
  createdBy: string;
  updatedAt: string;
}

export interface AuditEvent {
  id: string;
  at: string;
  user: string;
  action: string;
  record: string;
  prev?: string;
  next?: string;
}

export interface AccessUser {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'owner';
  active: boolean;
  lastLogin?: string;
}

export interface BusinessSettings {
  businessName: string;
  revenueBasis: 'kas' | 'akrual';
  expenseCategories: string[];
  revenueCategories: string[];
  accountingSetupComplete: boolean;
}
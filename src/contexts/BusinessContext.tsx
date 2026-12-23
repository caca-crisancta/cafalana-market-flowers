import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { useStore } from './StoreContext';
import { sampleExpenses, sampleRevenue } from '../data/finance';
import { samplePurchaseOrders, sampleReceipts, sampleRequests } from '../data/procurement';
import { sampleInventory } from '../data/inventory';
import { sampleAccessUsers, sampleEmployees, sampleSuppliers } from '../data/people';
import { defaultBusinessSettings, sampleDailyReports } from '../data/reports';
import { generateId } from '../utils/id';
import { nowLocalIso, todayLocal } from '../utils/date';
import { formatRupiah } from '../utils/currency';
import { PROCUREMENT_STATUS_META } from '../utils/status';
import type {
  AccessUser,
  ApprovalStatus,
  BusinessSettings,
  DailyReport,
  Employee,
  ExpenseRecord,
  GoodsReceipt,
  InventoryItem,
  ProcurementRequest,
  ProcurementStatus,
  PurchaseOrder,
  RevenueRecord,
  StockAdjustment,
  Supplier } from
'../types/business';

type NewRequest = Omit<ProcurementRequest, 'id' | 'status' | 'history' | 'poNumber'>;
type NewReceipt = Omit<GoodsReceipt, 'id' | 'itemName' | 'orderedQty'>;

interface BusinessValue {
  revenue: RevenueRecord[];
  addRevenue: (r: Omit<RevenueRecord, 'id'>) => void;
  confirmRevenuePayment: (id: string, by: string) => void;
  expenses: ExpenseRecord[];
  addExpense: (e: Omit<ExpenseRecord, 'id'>) => void;
  setExpenseApproval: (id: string, approval: ApprovalStatus, by: string) => void;
  requests: ProcurementRequest[];
  addRequest: (r: NewRequest, submit: boolean) => string;
  setRequestStatus: (id: string, status: ProcurementStatus, by: string, note?: string) => void;
  purchaseOrders: PurchaseOrder[];
  createPurchaseOrder: (requestId: string, data: {orderDate: string;expectedDate: string;agreedPrice: number;notes?: string;}, by: string) => string | null;
  receipts: GoodsReceipt[];
  recordReceipt: (r: NewReceipt) => {ok: boolean;message: string;};
  closePurchaseOrder: (poNumber: string, by: string) => void;
  inventory: InventoryItem[];
  adjustments: StockAdjustment[];
  adjustStock: (itemId: string, delta: number, reason: string, by: string) => boolean;
  updateMinStock: (itemId: string, minStock: number | null, by: string) => void;
  employees: Employee[];
  saveEmployee: (e: Employee, by: string) => void;
  suppliers: Supplier[];
  saveSupplier: (s: Supplier, by: string) => void;
  dailyReports: DailyReport[];
  saveDailyReport: (r: Omit<DailyReport, 'id' | 'updatedAt' | 'createdBy'> & {id?: string;}, by: string) => void;
  accessUsers: AccessUser[];
  updateAccessUser: (id: string, patch: Partial<Pick<AccessUser, 'role' | 'active'>>, by: string) => void;
  settings: BusinessSettings;
  updateSettings: (patch: Partial<BusinessSettings>, by: string) => void;
  resetBusinessDemo: () => void;
}

const BusinessContext = createContext<BusinessValue | null>(null);

function expenseCategoryFor(itemCategory: string): string {
  if (itemCategory === 'Bunga segar' || itemCategory === 'Bunga artificial') return 'Pengadaan Bunga';
  if (['Kertas wrapping', 'Pita', 'Kemasan'].includes(itemCategory)) return 'Kemasan';
  return 'Perlengkapan Operasional';
}

export function BusinessProvider({ children }: {children: React.ReactNode;}) {
  const { logAudit } = useStore();
  const [revenue, setRevenue] = usePersistentState<RevenueRecord[]>('cafalana.v1.revenue', sampleRevenue);
  const [expenses, setExpenses] = usePersistentState<ExpenseRecord[]>('cafalana.v1.expenses', sampleExpenses);
  const [requests, setRequests] = usePersistentState<ProcurementRequest[]>('cafalana.v1.requests', sampleRequests);
  const [purchaseOrders, setPurchaseOrders] = usePersistentState<PurchaseOrder[]>('cafalana.v1.pos', samplePurchaseOrders);
  const [receipts, setReceipts] = usePersistentState<GoodsReceipt[]>('cafalana.v1.receipts', sampleReceipts);
  const [inventory, setInventory] = usePersistentState<InventoryItem[]>('cafalana.v1.inventory', sampleInventory);
  const [adjustments, setAdjustments] = usePersistentState<StockAdjustment[]>('cafalana.v1.adjustments', []);
  const [employees, setEmployees] = usePersistentState<Employee[]>('cafalana.v1.employees', sampleEmployees);
  const [suppliers, setSuppliers] = usePersistentState<Supplier[]>('cafalana.v1.suppliers', sampleSuppliers);
  const [dailyReports, setDailyReports] = usePersistentState<DailyReport[]>('cafalana.v1.dailyReports', sampleDailyReports);
  const [accessUsers, setAccessUsers] = usePersistentState<AccessUser[]>('cafalana.v1.accessUsers', sampleAccessUsers);
  const [settings, setSettings] = usePersistentState<BusinessSettings>('cafalana.v1.businessSettings', defaultBusinessSettings);

  const addRevenue = useCallback(
    (r: Omit<RevenueRecord, 'id'>) => {
      const id = generateId('REV', revenue.map((x) => x.id));
      setRevenue((prev) => [{ ...r, id }, ...prev]);
      logAudit({ user: r.recordedBy, action: 'Pemasukan dicatat', record: id, next: formatRupiah(r.amount) });
    },
    [revenue, setRevenue, logAudit]
  );

  const confirmRevenuePayment = useCallback(
    (id: string, by: string) => {
      setRevenue((prev) => prev.map((r) => r.id === id ? { ...r, paidAmount: r.amount, paymentStatus: 'dikonfirmasi' } : r));
      logAudit({ user: by, action: 'Pembayaran dikonfirmasi', record: id });
    },
    [setRevenue, logAudit]
  );

  const addExpense = useCallback(
    (e: Omit<ExpenseRecord, 'id'>) => {
      const id = generateId('EXP', expenses.map((x) => x.id));
      setExpenses((prev) => [{ ...e, id }, ...prev]);
      logAudit({ user: e.recordedBy, action: 'Pengeluaran dicatat', record: id, next: formatRupiah(e.amount) });
    },
    [expenses, setExpenses, logAudit]
  );

  const setExpenseApproval = useCallback(
    (id: string, approval: ApprovalStatus, by: string) => {
      setExpenses((prev) => prev.map((e) => e.id === id ? { ...e, approval } : e));
      logAudit({ user: by, action: approval === 'disetujui' ? 'Pengeluaran disetujui' : 'Pengeluaran ditolak', record: id });
    },
    [setExpenses, logAudit]
  );

  const addRequest = useCallback(
    (r: NewRequest, submit: boolean) => {
      const id = generateId('PR', requests.map((x) => x.id));
      const at = nowLocalIso();
      setRequests((prev) => [
      { ...r, id, status: submit ? 'menunggu_persetujuan' : 'draft', history: [{ at, by: r.requestedBy, action: submit ? 'Diajukan' : 'Draft dibuat' }] },
      ...prev]
      );
      logAudit({ user: r.requestedBy, action: submit ? 'Permintaan pengadaan diajukan' : 'Draft pengadaan dibuat', record: id });
      return id;
    },
    [requests, setRequests, logAudit]
  );

  const setRequestStatus = useCallback(
    (id: string, status: ProcurementStatus, by: string, note?: string) => {
      const label = PROCUREMENT_STATUS_META[status].label;
      setRequests((prev) =>
      prev.map((r) => r.id === id ? { ...r, status, history: [...r.history, { at: nowLocalIso(), by, action: note ? `${label} — ${note}` : label }] } : r)
      );
      logAudit({ user: by, action: `Pengadaan: ${label}`, record: id });
    },
    [setRequests, logAudit]
  );

  const createPurchaseOrder = useCallback(
    (requestId: string, data: {orderDate: string;expectedDate: string;agreedPrice: number;notes?: string;}, by: string) => {
      const req = requests.find((r) => r.id === requestId);
      if (!req || req.status !== 'disetujui') return null;
      const yymm = `${data.orderDate.slice(2, 4)}${data.orderDate.slice(5, 7)}`;
      let seq = purchaseOrders.length + 1;
      let number = `PO-${yymm}-${String(seq).padStart(2, '0')}`;
      while (purchaseOrders.some((p) => p.number === number)) {
        seq += 1;
        number = `PO-${yymm}-${String(seq).padStart(2, '0')}`;
      }
      setPurchaseOrders((prev) => [
      { number, requestId, supplierId: req.supplierId, orderDate: data.orderDate, expectedDate: data.expectedDate, itemName: req.itemName, quantity: req.quantity, unit: req.unit, agreedPrice: data.agreedPrice, receivedQty: 0, status: 'dipesan', notes: data.notes },
      ...prev]
      );
      setRequests((prev) =>
      prev.map((r) => r.id === requestId ? { ...r, status: 'po_dibuat', poNumber: number, history: [...r.history, { at: nowLocalIso(), by, action: `${number} dibuat` }] } : r)
      );
      logAudit({ user: by, action: 'Pesanan pembelian dibuat', record: number });
      return number;
    },
    [requests, purchaseOrders, setPurchaseOrders, setRequests, logAudit]
  );

  const recordReceipt = useCallback(
    (r: NewReceipt) => {
      const po = purchaseOrders.find((p) => p.number === r.poNumber);
      if (!po) return { ok: false, message: 'Pesanan pembelian tidak ditemukan.' };
      if (po.status !== 'dipesan' && po.status !== 'sebagian_diterima') return { ok: false, message: 'Pesanan pembelian ini tidak lagi menerima barang.' };
      if (r.receivedQty <= 0 || r.rejectedQty < 0 || r.rejectedQty > r.receivedQty) return { ok: false, message: 'Jumlah diterima atau ditolak tidak valid.' };
      const accepted = r.receivedQty - r.rejectedQty;
      const remaining = po.quantity - po.receivedQty;
      if (accepted > remaining) return { ok: false, message: `Jumlah melebihi sisa pesanan (${remaining} ${po.unit}).` };
      const newReceived = po.receivedQty + accepted;
      const complete = newReceived >= po.quantity;
      const id = generateId('GR', receipts.map((x) => x.id));
      setReceipts((prev) => [{ ...r, id, itemName: po.itemName, orderedQty: po.quantity }, ...prev]);
      setPurchaseOrders((prev) => prev.map((p) => p.number === po.number ? { ...p, receivedQty: newReceived, status: complete ? 'diterima_lengkap' : 'sebagian_diterima' } : p));
      setRequests((prev) =>
      prev.map((q) =>
      q.id === po.requestId ?
      { ...q, status: complete ? 'diterima_lengkap' : 'sebagian_diterima', history: [...q.history, { at: nowLocalIso(), by: r.receivedBy, action: `Diterima ${accepted} ${po.unit}${complete ? ' — lengkap' : ''}` }] } :
      q
      )
      );
      const invItem = inventory.find((i) => i.name.toLowerCase() === po.itemName.toLowerCase());
      if (invItem && accepted > 0) {
        setInventory((prev) => prev.map((i) => i.id === invItem.id ? { ...i, stock: i.stock + accepted, updatedAt: nowLocalIso(), lastReceivedAt: r.date } : i));
      }
      logAudit({ user: r.receivedBy, action: 'Penerimaan barang dicatat', record: po.number, next: `${accepted} ${po.unit} diterima` });
      return {
        ok: true,
        message: invItem ? `Penerimaan dicatat. Stok "${invItem.name}" bertambah ${accepted}.` : 'Penerimaan dicatat. Item belum terdaftar di persediaan, stok tidak diubah.'
      };
    },
    [purchaseOrders, receipts, inventory, setReceipts, setPurchaseOrders, setRequests, setInventory, logAudit]
  );

  const closePurchaseOrder = useCallback(
    (poNumber: string, by: string) => {
      const po = purchaseOrders.find((p) => p.number === poNumber);
      if (!po || po.status !== 'diterima_lengkap') return;
      const req = requests.find((r) => r.id === po.requestId);
      let expenseId = po.expenseId;
      if (!expenseId) {
        expenseId = generateId('EXP', expenses.map((x) => x.id));
        const newExpense: ExpenseRecord = {
          id: expenseId,
          date: todayLocal(),
          category: expenseCategoryFor(req?.itemCategory ?? ''),
          description: `${po.itemName} — ${po.number}`,
          supplierId: po.supplierId,
          amount: po.agreedPrice * po.quantity,
          paymentMethod: 'Transfer Bank',
          approval: 'disetujui',
          recordedBy: by,
          poNumber: po.number,
          notes: 'Dibuat otomatis saat pesanan pembelian ditutup.'
        };
        setExpenses((prev) => [newExpense, ...prev]);
      }
      setPurchaseOrders((prev) => prev.map((p) => p.number === poNumber ? { ...p, status: 'selesai', expenseId } : p));
      setRequests((prev) => prev.map((r) => r.id === po.requestId ? { ...r, status: 'selesai', history: [...r.history, { at: nowLocalIso(), by, action: 'Ditutup setelah verifikasi' }] } : r));
      logAudit({ user: by, action: 'Pesanan pembelian ditutup', record: poNumber, next: `Pengeluaran ${expenseId}` });
    },
    [purchaseOrders, requests, expenses, setExpenses, setPurchaseOrders, setRequests, logAudit]
  );

  const adjustStock = useCallback(
    (itemId: string, delta: number, reason: string, by: string) => {
      const item = inventory.find((i) => i.id === itemId);
      if (!item || item.stock + delta < 0 || !reason.trim()) return false;
      setInventory((prev) => prev.map((i) => i.id === itemId ? { ...i, stock: i.stock + delta, updatedAt: nowLocalIso() } : i));
      setAdjustments((prev) => [{ id: generateId('ADJ'), itemId, at: nowLocalIso(), delta, reason, by }, ...prev]);
      logAudit({ user: by, action: 'Penyesuaian stok', record: itemId, prev: String(item.stock), next: `${item.stock + delta} (${reason})` });
      return true;
    },
    [inventory, setInventory, setAdjustments, logAudit]
  );

  const updateMinStock = useCallback(
    (itemId: string, minStock: number | null, by: string) => {
      setInventory((prev) => prev.map((i) => i.id === itemId ? { ...i, minStock, updatedAt: nowLocalIso() } : i));
      logAudit({ user: by, action: 'Batas minimum stok diubah', record: itemId, next: minStock === null ? 'Tidak diatur' : String(minStock) });
    },
    [setInventory, logAudit]
  );

  const saveEmployee = useCallback(
    (e: Employee, by: string) => {
      const exists = employees.some((x) => x.id === e.id);
      setEmployees((prev) => exists ? prev.map((x) => x.id === e.id ? e : x) : [e, ...prev]);
      logAudit({ user: by, action: exists ? 'Data karyawan diperbarui' : 'Karyawan ditambahkan', record: e.id });
    },
    [employees, setEmployees, logAudit]
  );

  const saveSupplier = useCallback(
    (s: Supplier, by: string) => {
      const exists = suppliers.some((x) => x.id === s.id);
      setSuppliers((prev) => exists ? prev.map((x) => x.id === s.id ? s : x) : [s, ...prev]);
      logAudit({ user: by, action: exists ? 'Data pemasok diperbarui' : 'Pemasok ditambahkan', record: s.id });
    },
    [suppliers, setSuppliers, logAudit]
  );

  const saveDailyReport = useCallback(
    (r: Omit<DailyReport, 'id' | 'updatedAt' | 'createdBy'> & {id?: string;}, by: string) => {
      const existing = r.id ? dailyReports.find((x) => x.id === r.id) : dailyReports.find((x) => x.date === r.date);
      const updatedAt = nowLocalIso();
      if (existing) {
        setDailyReports((prev) => prev.map((x) => x.id === existing.id ? { ...x, ...r, id: existing.id, updatedAt } : x));
      } else {
        const id = `DR-${r.date.slice(2, 4)}${r.date.slice(5, 7)}-${r.date.slice(8, 10)}`;
        setDailyReports((prev) => [{ ...r, id, createdBy: by, updatedAt }, ...prev]);
      }
      logAudit({ user: by, action: existing ? 'Laporan harian diperbarui' : 'Laporan harian dibuat', record: r.date });
    },
    [dailyReports, setDailyReports, logAudit]
  );

  const updateAccessUser = useCallback(
    (id: string, patch: Partial<Pick<AccessUser, 'role' | 'active'>>, by: string) => {
      const user = accessUsers.find((u) => u.id === id);
      setAccessUsers((prev) => prev.map((u) => u.id === id ? { ...u, ...patch } : u));
      if (user && patch.role) logAudit({ user: by, action: 'Peran pengguna diubah', record: id, prev: user.role, next: patch.role });
      if (user && patch.active !== undefined) logAudit({ user: by, action: 'Akses pengguna diubah', record: id, prev: user.active ? 'Aktif' : 'Nonaktif', next: patch.active ? 'Aktif' : 'Nonaktif' });
    },
    [accessUsers, setAccessUsers, logAudit]
  );

  const updateSettings = useCallback(
    (patch: Partial<BusinessSettings>, by: string) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      logAudit({ user: by, action: 'Pengaturan bisnis diubah', record: 'Pengaturan bisnis' });
    },
    [setSettings, logAudit]
  );

  const resetBusinessDemo = useCallback(() => {
    setRevenue(sampleRevenue);
    setExpenses(sampleExpenses);
    setRequests(sampleRequests);
    setPurchaseOrders(samplePurchaseOrders);
    setReceipts(sampleReceipts);
    setInventory(sampleInventory);
    setAdjustments([]);
    setEmployees(sampleEmployees);
    setSuppliers(sampleSuppliers);
    setDailyReports(sampleDailyReports);
    setAccessUsers(sampleAccessUsers);
    setSettings(defaultBusinessSettings);
  }, [setRevenue, setExpenses, setRequests, setPurchaseOrders, setReceipts, setInventory, setAdjustments, setEmployees, setSuppliers, setDailyReports, setAccessUsers, setSettings]);

  const value = useMemo<BusinessValue>(
    () => ({
      revenue, addRevenue, confirmRevenuePayment,
      expenses, addExpense, setExpenseApproval,
      requests, addRequest, setRequestStatus,
      purchaseOrders, createPurchaseOrder,
      receipts, recordReceipt, closePurchaseOrder,
      inventory, adjustments, adjustStock, updateMinStock,
      employees, saveEmployee,
      suppliers, saveSupplier,
      dailyReports, saveDailyReport,
      accessUsers, updateAccessUser,
      settings, updateSettings,
      resetBusinessDemo
    }),
    [revenue, addRevenue, confirmRevenuePayment, expenses, addExpense, setExpenseApproval, requests, addRequest, setRequestStatus, purchaseOrders, createPurchaseOrder, receipts, recordReceipt, closePurchaseOrder, inventory, adjustments, adjustStock, updateMinStock, employees, saveEmployee, suppliers, saveSupplier, dailyReports, saveDailyReport, accessUsers, updateAccessUser, settings, updateSettings, resetBusinessDemo]
  );

  return <BusinessContext.Provider value={value}>{children}</BusinessContext.Provider>;
}

export function useBusiness(): BusinessValue {
  const ctx = useContext(BusinessContext);
  if (!ctx) throw new Error('useBusiness must be used within BusinessProvider');
  return ctx;
}
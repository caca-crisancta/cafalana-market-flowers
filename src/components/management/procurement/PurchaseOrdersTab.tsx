import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { AlertTriangleIcon } from 'lucide-react';
import { DataTable, type Column } from '../../dashboard/DataTable';
import { StatusBadge } from '../../ui/StatusBadge';
import { Button } from '../../ui/Button';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { GoodsReceivingDialog } from './GoodsReceivingDialog';
import { useBusiness } from '../../../contexts/BusinessContext';
import { useAuth } from '../../../contexts/AuthContext';
import { PO_STATUS_META } from '../../../utils/status';
import { formatRupiah } from '../../../utils/currency';
import { DEMO_TODAY, formatDate } from '../../../utils/date';
import type { PurchaseOrder } from '../../../types/business';

export function isPoDelayed(po: PurchaseOrder): boolean {
  return (po.status === 'dipesan' || po.status === 'sebagian_diterima') && po.expectedDate < DEMO_TODAY;
}

export function PurchaseOrdersTab() {
  const { purchaseOrders, suppliers, closePurchaseOrder } = useBusiness();
  const { user } = useAuth();
  const [receiving, setReceiving] = useState<string | null>(null);
  const [closing, setClosing] = useState<PurchaseOrder | null>(null);

  const columns: Column<PurchaseOrder>[] = [
  { key: 'no', header: 'No. PO', render: (p) => <span className="font-mono text-xs font-medium">{p.number}</span> },
  {
    key: 'sup',
    header: 'Pemasok',
    render: (p) =>
    <Link to={`/manager/pemasok/${p.supplierId}`} className="text-xs text-plum hover:underline">
          {suppliers.find((s) => s.id === p.supplierId)?.name}
        </Link>

  },
  { key: 'item', header: 'Barang', render: (p) => p.itemName },
  { key: 'od', header: 'Tgl Pesan', render: (p) => formatDate(p.orderDate) },
  {
    key: 'ed',
    header: 'Perkiraan Tiba',
    render: (p) =>
    <span className="flex items-center gap-1 whitespace-nowrap">
          {formatDate(p.expectedDate)}
          {isPoDelayed(p) &&
      <span className="inline-flex items-center gap-0.5 text-xs font-medium text-danger">
              <AlertTriangleIcon className="h-3.5 w-3.5" /> Terlambat
            </span>
      }
        </span>

  },
  { key: 'qty', header: 'Diterima / Dipesan', align: 'right', render: (p) => `${p.receivedQty} / ${p.quantity} ${p.unit}` },
  { key: 'price', header: 'Harga Satuan', align: 'right', render: (p) => <span className="tabular-nums">{formatRupiah(p.agreedPrice)}</span> },
  { key: 'total', header: 'Total', align: 'right', render: (p) => <span className="tabular-nums">{formatRupiah(p.agreedPrice * p.quantity)}</span> },
  { key: 'ref', header: 'Ref. Persetujuan', render: (p) => <span className="font-mono text-xs">{p.requestId}</span> },
  { key: 'status', header: 'Status', render: (p) => <StatusBadge meta={PO_STATUS_META[p.status]} /> },
  {
    key: 'act',
    header: 'Aksi',
    align: 'right',
    render: (p) =>
    p.status === 'dipesan' || p.status === 'sebagian_diterima' ?
    <Button size="sm" variant="outline" onClick={() => setReceiving(p.number)}>
            Terima Barang
          </Button> :
    p.status === 'diterima_lengkap' ?
    <Button size="sm" onClick={() => setClosing(p)}>
            Verifikasi & Tutup
          </Button> :
    p.expenseId ?
    <span className="text-xs text-muted">Biaya: {p.expenseId}</span> :
    null
  }];


  return (
    <>
      <DataTable columns={columns} rows={purchaseOrders} rowKey={(p) => p.number} caption="Pesanan pembelian" minWidth={1280} emptyText="Buat PO dari permintaan yang sudah disetujui." />
      <GoodsReceivingDialog open={!!receiving} poNumber={receiving ?? undefined} onClose={() => setReceiving(null)} />
      <ConfirmDialog
        open={!!closing}
        title={`Tutup ${closing?.number}?`}
        message={
        closing?.expenseId ?
        'PO sudah terhubung ke catatan pengeluaran. Status akan ditutup tanpa membuat pengeluaran baru.' :
        `Biaya aktual ${closing ? formatRupiah(closing.agreedPrice * closing.quantity) : ''} akan dicatat sebagai satu pengeluaran yang terhubung ke PO ini, sehingga tidak terhitung ganda.`
        }
        confirmLabel="Verifikasi & Tutup"
        tone="success"
        onConfirm={() => {
          if (closing) {
            closePurchaseOrder(closing.number, user!.name);
            toast.success(`${closing.number} ditutup dan biaya tercatat`);
          }
          setClosing(null);
        }}
        onCancel={() => setClosing(null)} />
      
    </>);

}
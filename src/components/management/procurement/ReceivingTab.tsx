import React, { useState } from 'react';
import { PlusIcon } from 'lucide-react';
import { DataTable, type Column } from '../../dashboard/DataTable';
import { Button } from '../../ui/Button';
import { GoodsReceivingDialog } from './GoodsReceivingDialog';
import { useBusiness } from '../../../contexts/BusinessContext';
import { formatDate } from '../../../utils/date';
import type { GoodsReceipt } from '../../../types/business';

export function ReceivingTab() {
  const { receipts } = useBusiness();
  const [open, setOpen] = useState(false);

  const columns: Column<GoodsReceipt>[] = [
  { key: 'id', header: 'ID', render: (r) => <span className="font-mono text-xs">{r.id}</span> },
  { key: 'po', header: 'No. PO', render: (r) => <span className="font-mono text-xs">{r.poNumber}</span> },
  { key: 'date', header: 'Tanggal Diterima', render: (r) => formatDate(r.date) },
  { key: 'item', header: 'Barang', render: (r) => r.itemName },
  { key: 'ord', header: 'Dipesan', align: 'right', render: (r) => r.orderedQty },
  { key: 'rec', header: 'Diterima', align: 'right', render: (r) => r.receivedQty },
  { key: 'rej', header: 'Rusak/Ditolak', align: 'right', render: (r) => <span className={r.rejectedQty > 0 ? 'font-medium text-danger' : ''}>{r.rejectedQty}</span> },
  { key: 'note', header: 'Surat Jalan', render: (r) => r.deliveryNote },
  { key: 'by', header: 'Diterima oleh', render: (r) => r.receivedBy },
  { key: 'notes', header: 'Catatan', render: (r) => <span className="text-xs text-muted">{r.notes ?? '—'}</span> }];


  return (
    <>
      <div className="flex justify-end border-b border-softgray px-4 py-3 sm:px-5">
        <Button size="sm" icon={<PlusIcon className="h-3.5 w-3.5" />} onClick={() => setOpen(true)}>
          Catat Penerimaan
        </Button>
      </div>
      <DataTable columns={columns} rows={[...receipts].sort((a, b) => b.date.localeCompare(a.date))} rowKey={(r) => r.id} caption="Penerimaan barang" minWidth={1100} />
      <GoodsReceivingDialog open={open} onClose={() => setOpen(false)} />
    </>);

}
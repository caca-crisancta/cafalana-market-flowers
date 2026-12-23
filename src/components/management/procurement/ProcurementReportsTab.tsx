import React, { useMemo } from 'react';
import { Panel } from '../../dashboard/Panel';
import { BreakdownList } from '../../dashboard/BreakdownList';
import { useBusiness } from '../../../contexts/BusinessContext';
import { groupSum } from '../../../utils/finance';
import { formatDate, formatMonth } from '../../../utils/date';
import { formatRupiah } from '../../../utils/currency';
import { isPoDelayed } from './PurchaseOrdersTab';

export function ProcurementReportsTab() {
  const { purchaseOrders, requests, suppliers } = useBusiness();
  const active = purchaseOrders.filter((p) => p.status !== 'dibatalkan');
  const supplierName = (id: string) => suppliers.find((s) => s.id === id)?.name ?? id;

  const byMonth = useMemo(() => groupSum(active, (p) => formatMonth(p.orderDate.slice(0, 7)), (p) => p.agreedPrice * p.quantity), [active]);
  const bySupplier = useMemo(() => groupSum(active, (p) => supplierName(p.supplierId), (p) => p.agreedPrice * p.quantity), [active]);
  const byCategory = useMemo(
    () => groupSum(active, (p) => requests.find((r) => r.id === p.requestId)?.itemCategory ?? 'Lainnya', (p) => p.agreedPrice * p.quantity),
    [active, requests]
  );
  const outstanding = purchaseOrders.filter((p) => p.status === 'dipesan' || p.status === 'sebagian_diterima');
  const delayed = purchaseOrders.filter(isPoDelayed);
  const approvals = requests.
  flatMap((r) => r.history.filter((h) => /Disetujui|Ditolak|Revisi/.test(h.action)).map((h) => ({ ...h, id: r.id, item: r.itemName }))).
  sort((a, b) => b.at.localeCompare(a.at)).
  slice(0, 10);

  return (
    <div className="grid gap-6 p-4 sm:p-5 lg:grid-cols-3">
      <Panel title="Pembelian per Bulan" description="Berdasarkan nilai PO">
        <BreakdownList items={byMonth} />
      </Panel>
      <Panel title="Pembelian per Pemasok">
        <BreakdownList items={bySupplier} color="#C8B6E2" />
      </Panel>
      <Panel title="Belanja per Kategori Barang">
        <BreakdownList items={byCategory} color="#E7A3BD" />
      </Panel>
      <Panel title={`PO Belum Selesai (${outstanding.length})`}>
        <ul className="divide-y divide-softgray">
          {outstanding.length === 0 && <li className="px-5 py-4 text-sm text-muted">Tidak ada.</li>}
          {outstanding.map((p) =>
          <li key={p.number} className="px-5 py-3 text-sm">
              <p className="font-medium">
                {p.number} · {p.itemName}
              </p>
              <p className="text-xs text-muted">
                {p.receivedQty}/{p.quantity} {p.unit} · {formatRupiah(p.agreedPrice * p.quantity)}
              </p>
            </li>
          )}
        </ul>
      </Panel>
      <Panel title={`Pengiriman Terlambat (${delayed.length})`}>
        <ul className="divide-y divide-softgray">
          {delayed.length === 0 && <li className="px-5 py-4 text-sm text-muted">Tidak ada keterlambatan tercatat.</li>}
          {delayed.map((p) =>
          <li key={p.number} className="px-5 py-3 text-sm">
              <p className="font-medium text-danger">{p.number}</p>
              <p className="text-xs text-muted">
                Perkiraan {formatDate(p.expectedDate)} · {supplierName(p.supplierId)}
              </p>
            </li>
          )}
        </ul>
      </Panel>
      <Panel title="Riwayat Persetujuan">
        <ul className="divide-y divide-softgray">
          {approvals.map((a, i) =>
          <li key={i} className="px-5 py-3 text-sm">
              <p>
                <span className="font-mono text-xs">{a.id}</span> · {a.action}
              </p>
              <p className="text-xs text-muted">
                {a.item} · {a.by} · {formatDate(a.at)}
              </p>
            </li>
          )}
        </ul>
      </Panel>
    </div>);

}
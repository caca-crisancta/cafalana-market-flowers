import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { DataTable, type Column } from '../../components/dashboard/DataTable';
import { Modal } from '../../components/ui/Modal';
import { Button } from '../../components/ui/Button';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useStore, orderSubtotal } from '../../contexts/StoreContext';
import { ORDER_STATUS_META } from '../../utils/status';
import { formatRupiah } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { inputClass } from '../../utils/styles';

interface CustomerRow {
  phone: string;
  name: string;
  orders: number;
  completed: number;
  value: number;
  last: string;
}

export function OrderHistory() {
  const { orders } = useStore();
  const [params] = useSearchParams();
  const [q, setQ] = useState('');
  const [selected, setSelected] = useState<string | null>(params.get('telepon'));

  const customers = useMemo<CustomerRow[]>(() => {
    const map = new Map<string, CustomerRow>();
    orders.forEach((o) => {
      const row = map.get(o.customerPhone) ?? { phone: o.customerPhone, name: o.customerName, orders: 0, completed: 0, value: 0, last: o.createdAt };
      row.orders += 1;
      if (o.status === 'selesai') row.completed += 1;
      if (o.status !== 'dibatalkan') row.value += orderSubtotal(o);
      if (o.createdAt > row.last) {
        row.last = o.createdAt;
        row.name = o.customerName;
      }
      map.set(o.customerPhone, row);
    });
    const term = q.trim().toLowerCase();
    return Array.from(map.values()).
    filter((c) => !term || `${c.name} ${c.phone}`.toLowerCase().includes(term)).
    sort((a, b) => b.last.localeCompare(a.last));
  }, [orders, q]);

  const selectedOrders = orders.filter((o) => o.customerPhone === selected).sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const columns: Column<CustomerRow>[] = [
  { key: 'name', header: 'Pelanggan', render: (c) => <span className="font-medium">{c.name}</span> },
  { key: 'phone', header: 'WhatsApp', render: (c) => c.phone },
  { key: 'orders', header: 'Total Pesanan', align: 'right', render: (c) => c.orders },
  { key: 'done', header: 'Selesai', align: 'right', render: (c) => c.completed },
  { key: 'value', header: 'Nilai Pesanan', align: 'right', render: (c) => <span className="tabular-nums">{formatRupiah(c.value)}</span> },
  { key: 'last', header: 'Pesanan Terakhir', render: (c) => formatDate(c.last) },
  {
    key: 'act',
    header: 'Aksi',
    align: 'right',
    render: (c) =>
    <Button variant="outline" size="sm" onClick={() => setSelected(c.phone)}>
          Lihat riwayat
        </Button>

  }];


  return (
    <div>
      <PageHeader title="Riwayat Pesanan" subtitle="Riwayat pesanan online per pelanggan. Nilai pesanan bukan pembayaran yang sudah diterima." />
      <Panel
        title={`${customers.length} pelanggan`}
        actions={
        <div className="relative w-full sm:w-64">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve" aria-hidden="true" />
            <label htmlFor="hist-q" className="sr-only">
              Cari pelanggan
            </label>
            <input id="hist-q" className={`${inputClass} pl-9`} placeholder="Nama atau nomor" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        }>
        
        <DataTable columns={columns} rows={customers} rowKey={(c) => c.phone} caption="Riwayat pelanggan" emptyTitle="Pelanggan tidak ditemukan" />
      </Panel>

      <Modal open={!!selected && selectedOrders.length > 0} onClose={() => setSelected(null)} title={selectedOrders[0]?.customerName ?? 'Riwayat'} description={selected ?? undefined} size="lg">
        <ul className="divide-y divide-softgray">
          {selectedOrders.map((o) =>
          <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <Link to={`/admin/pesanan/${o.id}`} className="text-sm font-medium text-plum hover:underline">
                  {o.id}
                </Link>
                <p className="text-xs text-muted">
                  {formatDate(o.createdAt, true)} · {o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold tabular-nums">{formatRupiah(orderSubtotal(o))}</span>
                <StatusBadge meta={ORDER_STATUS_META[o.status]} />
              </div>
            </li>
          )}
        </ul>
      </Modal>
    </div>);

}
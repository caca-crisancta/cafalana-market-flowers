import React, { useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { SearchIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { OrdersTable } from '../../components/admin/OrdersTable';
import { StatusUpdateDialog } from '../../components/admin/StatusUpdateDialog';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { can } from '../../utils/permissions';
import { ORDER_STATUSES, ORDER_STATUS_META } from '../../utils/status';
import { inputClass } from '../../utils/styles';
import type { Order, OrderStatus } from '../../types/orders';

const INCOMING: OrderStatus[] = ['pesanan_masuk', 'menunggu_konfirmasi', 'menunggu_pembayaran'];

export function OrdersList({ mode }: {mode: 'incoming' | 'all';}) {
  const { orders, methods } = useStore();
  const { user } = useAuth();
  const location = useLocation();
  const [params] = useSearchParams();
  const basePath = location.pathname.startsWith('/manager') ? '/manager' : '/admin';
  const canUpdate = basePath === '/admin' && can(user?.role, 'orders.update');
  const [q, setQ] = useState(params.get('q') ?? '');
  const [status, setStatus] = useState<string>('semua');
  const [method, setMethod] = useState<string>('semua');
  const [updating, setUpdating] = useState<Order | null>(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return orders.
    filter((o) => mode === 'incoming' ? INCOMING.includes(o.status) : true).
    filter((o) => status === 'semua' || o.status === status).
    filter((o) => method === 'semua' || o.method === method).
    filter((o) => !term || `${o.id} ${o.customerName} ${o.customerPhone}`.toLowerCase().includes(term)).
    sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }, [orders, mode, status, method, q]);

  const statusOptions = mode === 'incoming' ? INCOMING : ORDER_STATUSES;

  return (
    <div>
      <PageHeader
        title={mode === 'incoming' ? 'Pesanan Masuk' : basePath === '/manager' ? 'Pesanan Online' : 'Semua Pesanan'}
        subtitle={
        mode === 'incoming' ?
        'Pesanan baru yang perlu dikonfirmasi dan menunggu pembayaran.' :
        basePath === '/manager' ?
        'Tinjauan pesanan online (hanya baca). Perubahan status dilakukan oleh Admin.' :
        'Seluruh pesanan online beserta statusnya.'
        } />
      
      <Panel
        actions={
        <div className="flex w-full flex-col gap-2 sm:flex-row">
            <div className="relative sm:w-64">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mauve" aria-hidden="true" />
              <label htmlFor="orders-q" className="sr-only">
                Cari pesanan
              </label>
              <input id="orders-q" className={`${inputClass} pl-9`} placeholder="ID, nama, atau nomor" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <label htmlFor="orders-status" className="sr-only">
              Filter status
            </label>
            <select id="orders-status" className={`${inputClass} sm:w-52`} value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="semua">Semua status</option>
              {statusOptions.map((s) =>
            <option key={s} value={s}>
                  {ORDER_STATUS_META[s].label}
                </option>
            )}
            </select>
            <label htmlFor="orders-method" className="sr-only">
              Filter metode
            </label>
            <select id="orders-method" className={`${inputClass} sm:w-44`} value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="semua">Semua metode</option>
              {methods.map((m) =>
            <option key={m.id} value={m.id}>
                  {m.label}
                </option>
            )}
            </select>
          </div>
        }
        title={`${filtered.length} pesanan`}>
        
        <OrdersTable orders={filtered} basePath={basePath} canUpdate={canUpdate} onUpdate={setUpdating} emptyText="Coba ubah filter atau kata kunci." />
      </Panel>
      <StatusUpdateDialog order={updating} onClose={() => setUpdating(null)} />
    </div>);

}
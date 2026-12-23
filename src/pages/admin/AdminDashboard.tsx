import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRightIcon, CheckCircle2Icon, ClockIcon, InboxIcon, PackageIcon, TruckIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { KpiCard } from '../../components/dashboard/KpiCard';
import { Panel } from '../../components/dashboard/Panel';
import { OrdersTable } from '../../components/admin/OrdersTable';
import { StatusUpdateDialog } from '../../components/admin/StatusUpdateDialog';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { can } from '../../utils/permissions';
import { ACTIVE_ORDER_STATUSES, ORDER_STATUS_META } from '../../utils/status';
import { DEMO_TODAY, addDays, eachDay, shortDay } from '../../utils/date';
import type { Order } from '../../types/orders';

export function AdminDashboard() {
  const { orders, methods } = useStore();
  const { user } = useAuth();
  const [updating, setUpdating] = useState<Order | null>(null);

  const stats = useMemo(() => {
    const count = (statuses: string[]) => orders.filter((o) => statuses.includes(o.status)).length;
    const weekFrom = addDays(DEMO_TODAY, -6);
    return {
      today: orders.filter((o) => o.createdAt.slice(0, 10) === DEMO_TODAY).length,
      waiting: count(['pesanan_masuk', 'menunggu_konfirmasi']),
      processing: count(['menunggu_pembayaran', 'pembayaran_dikonfirmasi', 'sedang_disiapkan']),
      ready: count(['siap_diambil', 'menunggu_kurir', 'dalam_pengiriman']),
      done: orders.filter((o) => o.status === 'selesai' && o.history[o.history.length - 1]?.at.slice(0, 10) >= weekFrom).length
    };
  }, [orders]);

  const actionable = useMemo(
    () => orders.filter((o) => ACTIVE_ORDER_STATUSES.includes(o.status)).sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [orders]
  );

  const weekly = useMemo(
    () =>
    eachDay(addDays(DEMO_TODAY, -6), DEMO_TODAY).map((d) => ({
      day: shortDay(d),
      pesanan: orders.filter((o) => o.createdAt.slice(0, 10) === d).length
    })),
    [orders]
  );

  const schedule = useMemo(
    () =>
    orders.
    filter((o) => o.requestedDate === DEMO_TODAY && ACTIVE_ORDER_STATUSES.includes(o.status)).
    sort((a, b) => (a.requestedTime ?? '').localeCompare(b.requestedTime ?? '')),
    [orders]
  );

  return (
    <div>
      <PageHeader title="Dashboard Admin" subtitle="Pantau dan kelola pesanan Cafalana Market Flowers." />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <KpiCard label="Menunggu Konfirmasi" value={stats.waiting} hint="pesanan perlu ditinjau" icon={ClockIcon} emphasis />
        <KpiCard label="Pesanan Hari Ini" value={stats.today} hint="jumlah pesanan" icon={InboxIcon} />
        <KpiCard label="Sedang Diproses" value={stats.processing} hint="jumlah pesanan" icon={PackageIcon} />
        <KpiCard label="Siap Diambil atau Dikirim" value={stats.ready} hint="jumlah pesanan" icon={TruckIcon} />
        <KpiCard label="Selesai" value={stats.done} hint="7 hari terakhir" icon={CheckCircle2Icon} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Panel
          title="Pesanan yang Perlu Ditangani"
          description="Pesanan aktif, terbaru di atas."
          actions={
          <Link to="/admin/pesanan" className="inline-flex items-center gap-1 text-sm font-medium text-plum hover:underline">
              Semua pesanan <ArrowRightIcon className="h-4 w-4" />
            </Link>
          }>
          
          <OrdersTable orders={actionable.slice(0, 8)} basePath="/admin" canUpdate={can(user?.role, 'orders.update')} onUpdate={setUpdating} emptyText="Semua pesanan sudah ditangani." />
        </Panel>

        <div className="space-y-6">
          <Panel title="Jadwal Hari Ini" description="Pengiriman & pengambilan yang diminta hari ini.">
            {schedule.length === 0 ?
            <p className="px-5 py-6 text-sm text-muted">Tidak ada jadwal untuk hari ini.</p> :

            <ul className="divide-y divide-softgray">
                {schedule.map((o) =>
              <li key={o.id}>
                    <Link to={`/admin/pesanan/${o.id}`} className="flex items-center gap-3 px-5 py-3 hover:bg-ivory">
                      <span className="w-12 shrink-0 text-sm font-semibold tabular-nums text-plum">{o.requestedTime ?? '—'}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-charcoal">{o.customerName}</span>
                        <span className="block text-xs text-muted">{methods.find((m) => m.id === o.method)?.label}</span>
                      </span>
                      <StatusBadge meta={ORDER_STATUS_META[o.status]} />
                    </Link>
                  </li>
              )}
              </ul>
            }
          </Panel>

          <Panel title="Pesanan Harian" description="Jumlah pesanan masuk, 7 hari terakhir.">
            <div className="h-48 px-2 pt-4" role="img" aria-label={`Grafik pesanan harian: ${weekly.map((w) => `${w.day} ${w.pesanan}`).join(', ')}`}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weekly} margin={{ top: 4, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid vertical={false} stroke="#E8E2E8" />
                  <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#665869' }} axisLine={false} tickLine={false} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#665869' }} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: '#F5F0FA' }} formatter={(v: number) => [`${v} pesanan`, 'Jumlah']} />
                  <Bar dataKey="pesanan" fill="#76558F" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>
      </div>

      <StatusUpdateDialog order={updating} onClose={() => setUpdating(null)} />
    </div>);

}
import React, { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeftIcon, LockIcon, MessageCircleIcon, PencilIcon, RefreshCwIcon, SearchXIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { StatusUpdateDialog } from '../../components/admin/StatusUpdateDialog';
import { OrderEditDialog } from '../../components/admin/OrderEditDialog';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button, buttonClasses } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';
import { useStore, orderSubtotal } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { can } from '../../utils/permissions';
import { FULFILLMENT_STATUS_META, ORDER_STATUS_META, nextOrderStatuses } from '../../utils/status';
import { categoryName } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { customerWaLink } from '../../utils/whatsapp';
import { inputClass } from '../../utils/styles';

export function OrderDetail() {
  const { id } = useParams();
  const location = useLocation();
  const { orders, methods, addInternalNote } = useStore();
  const { user } = useAuth();
  const basePath = location.pathname.startsWith('/manager') ? '/manager' : '/admin';
  const canUpdate = basePath === '/admin' && can(user?.role, 'orders.update');
  const order = orders.find((o) => o.id === id);
  const [statusOpen, setStatusOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [note, setNote] = useState('');

  if (!order) {
    return (
      <EmptyState
        icon={SearchXIcon}
        title="Pesanan tidak ditemukan"
        action={
        <Link to={`${basePath}/pesanan`} className={buttonClasses('primary')}>
            Kembali ke daftar pesanan
          </Link>
        } />);


  }

  const method = methods.find((m) => m.id === order.method);
  const wa = customerWaLink(order.customerPhone, `Halo ${order.customerName}, kami dari Cafalana Market Flowers terkait pesanan ${order.id}.`);
  const customerOrders = orders.filter((o) => o.customerPhone === order.customerPhone).length;
  const isPickup = order.method === 'ambil_sendiri';

  const addNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() || !user) return;
    addInternalNote(order.id, note.trim(), user.name);
    setNote('');
    toast.success('Catatan internal ditambahkan');
  };

  const row = (label: string, value?: React.ReactNode) =>
  <div className="grid grid-cols-[140px_1fr] gap-3 py-2 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-charcoal">{value || '—'}</dd>
    </div>;


  return (
    <div>
      <Link to={`${basePath}/pesanan`} className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-plum">
        <ArrowLeftIcon className="h-4 w-4" /> Kembali
      </Link>
      <PageHeader
        title={order.id}
        subtitle={`Dibuat ${formatDate(order.createdAt, true)} · Sumber: ${order.source === 'website' ? 'Checkout website' : order.source === 'whatsapp' ? 'WhatsApp' : 'Data contoh'}`}
        actions={
        <>
            <StatusBadge meta={ORDER_STATUS_META[order.status]} />
            {wa &&
          <a href={wa} target="_blank" rel="noopener noreferrer" className={buttonClasses('outline', 'md')}>
                <MessageCircleIcon className="h-4 w-4" /> WhatsApp
              </a>
          }
            {canUpdate &&
          <Button variant="outline" icon={<PencilIcon className="h-4 w-4" />} onClick={() => setEditOpen(true)}>
                Edit Detail
              </Button>
          }
            {canUpdate && nextOrderStatuses(order.status, order.method).length > 0 &&
          <Button icon={<RefreshCwIcon className="h-4 w-4" />} onClick={() => setStatusOpen(true)}>
                Perbarui Status
              </Button>
          }
          </>
        } />
      

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Panel title="Produk">
            <ul className="divide-y divide-softgray">
              {order.items.map((item, i) =>
              <li key={`${item.productId}-${i}`} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-charcoal">{item.name}</p>
                    <p className="text-xs text-muted">
                      {categoryName(item.category)} · {item.quantity} × {formatRupiah(item.price)}
                    </p>
                    {item.customization.length > 0 &&
                  <dl className="mt-2 space-y-0.5 rounded-lg bg-mist px-3 py-2 text-xs">
                        {item.customization.map((c) =>
                    <div key={c.key}>
                            <dt className="inline font-medium text-charcoal">{c.label}: </dt>
                            <dd className="inline text-muted">{c.value}</dd>
                          </div>
                    )}
                      </dl>
                  }
                  </div>
                  <p className="text-sm font-semibold tabular-nums text-charcoal">{formatRupiah(item.price * item.quantity)}</p>
                </li>
              )}
            </ul>
            <div className="flex items-center justify-between border-t border-softgray bg-ivory px-5 py-3">
              <span className="text-sm text-muted">Subtotal produk (belum termasuk ongkir)</span>
              <span className="text-base font-semibold tabular-nums text-charcoal">{formatRupiah(orderSubtotal(order))}</span>
            </div>
          </Panel>

          <Panel title="Penerimaan Pesanan">
            <dl className="divide-y divide-softgray px-5 py-2">
              {row('Metode', method?.label)}
              {!isPickup && row('Alamat', order.address)}
              {row('Tanggal diminta', order.requestedDate ? formatDate(order.requestedDate) : undefined)}
              {row('Waktu diminta', order.requestedTime)}
              {row('Penerima', order.recipientName)}
              {row('Pesan kartu', order.cardMessage)}
              {row('Catatan pelanggan', order.notes)}
              {row('Status pengiriman', <StatusBadge meta={FULFILLMENT_STATUS_META[order.fulfillment.status]} />)}
              {order.fulfillment.courierName && row('Kurir', order.fulfillment.courierName)}
              {order.fulfillment.bookingRef && row('Ref. booking', order.fulfillment.bookingRef)}
              {order.fulfillment.fee != null && row('Biaya kirim', formatRupiah(order.fulfillment.fee))}
            </dl>
            {basePath === '/admin' &&
            <div className="border-t border-softgray px-5 py-3">
                <Link to="/admin/pengiriman" className="text-sm font-medium text-plum hover:underline">
                  Kelola di Pengiriman & Pengambilan →
                </Link>
              </div>
            }
          </Panel>

          <Panel title="Catatan Internal" description="Hanya untuk tim. Tidak pernah disertakan dalam pesan ke pelanggan.">
            <ul className="divide-y divide-softgray">
              {order.internalNotes.length === 0 && <li className="px-5 py-4 text-sm text-muted">Belum ada catatan internal.</li>}
              {order.internalNotes.map((n, i) =>
              <li key={i} className="px-5 py-3">
                  <p className="text-sm text-charcoal">{n.text}</p>
                  <p className="mt-1 text-xs text-muted">
                    {n.by} · {formatDate(n.at, true)}
                  </p>
                </li>
              )}
            </ul>
            {canUpdate &&
            <form onSubmit={addNote} className="flex gap-2 border-t border-softgray px-5 py-4">
                <label htmlFor="internal-note" className="sr-only">
                  Tambah catatan internal
                </label>
                <input id="internal-note" className={inputClass} placeholder="Tambah catatan operasional…" value={note} onChange={(e) => setNote(e.target.value)} />
                <Button type="submit" disabled={!note.trim()} icon={<LockIcon className="h-3.5 w-3.5" />}>
                  Simpan
                </Button>
              </form>
            }
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Pelanggan">
            <dl className="divide-y divide-softgray px-5 py-2">
              {row('Nama', order.customerName)}
              {row('WhatsApp', order.customerPhone)}
              {row('Total pesanan', `${customerOrders} pesanan`)}
            </dl>
            {basePath === '/admin' &&
            <div className="border-t border-softgray px-5 py-3">
                <Link to={`/admin/riwayat?telepon=${encodeURIComponent(order.customerPhone)}`} className="text-sm font-medium text-plum hover:underline">
                  Lihat riwayat pelanggan →
                </Link>
              </div>
            }
          </Panel>

          <Panel title="Riwayat Status">
            <ol className="relative px-5 py-4">
              {[...order.history].reverse().map((h, i) =>
              <li key={i} className="relative pb-5 pl-6 last:pb-0">
                  <span className={`absolute left-0 top-1 h-2.5 w-2.5 rounded-full ${i === 0 ? 'bg-plum' : 'bg-lavender'}`} aria-hidden="true" />
                  {i < order.history.length - 1 && <span className="absolute left-[4.5px] top-4 h-full w-px bg-softgray" aria-hidden="true" />}
                  <p className="text-sm font-medium text-charcoal">{ORDER_STATUS_META[h.status].label}</p>
                  <p className="text-xs text-muted">
                    {formatDate(h.at, true)} · {h.by}
                  </p>
                  {h.note && <p className="mt-1 text-xs text-muted">{h.note}</p>}
                </li>
              )}
            </ol>
          </Panel>
        </div>
      </div>

      <StatusUpdateDialog order={statusOpen ? order : null} onClose={() => setStatusOpen(false)} />
      <OrderEditDialog order={editOpen ? order : null} onClose={() => setEditOpen(false)} />
    </div>);

}
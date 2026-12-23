import React from 'react';
import { Link } from 'react-router-dom';
import { EyeIcon, MessageCircleIcon, RefreshCwIcon } from 'lucide-react';
import { DataTable, type Column } from '../dashboard/DataTable';
import { StatusBadge } from '../ui/StatusBadge';
import { useStore, orderItemCount, orderSubtotal } from '../../contexts/StoreContext';
import { ORDER_STATUS_META, nextOrderStatuses } from '../../utils/status';
import { formatRupiah } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import { customerWaLink } from '../../utils/whatsapp';
import type { Order } from '../../types/orders';

interface OrdersTableProps {
  orders: Order[];
  basePath: string;
  canUpdate: boolean;
  onUpdate?: (order: Order) => void;
  emptyText?: string;
}

const iconBtn = 'inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:bg-mist hover:text-plum';

export function OrdersTable({ orders, basePath, canUpdate, onUpdate, emptyText }: OrdersTableProps) {
  const { methods } = useStore();
  const methodLabel = (id: string) => methods.find((m) => m.id === id)?.label ?? id;

  const columns: Column<Order>[] = [
  {
    key: 'id',
    header: 'Order ID',
    render: (o) =>
    <Link to={`${basePath}/pesanan/${o.id}`} className="font-medium text-plum hover:underline">
          {o.id}
        </Link>

  },
  { key: 'date', header: 'Tanggal Pesanan', render: (o) => <span className="whitespace-nowrap">{formatDate(o.createdAt, true)}</span> },
  { key: 'customer', header: 'Nama Pelanggan', render: (o) => o.customerName },
  { key: 'qty', header: 'Jumlah Produk', align: 'right', render: (o) => orderItemCount(o) },
  { key: 'subtotal', header: 'Subtotal', align: 'right', render: (o) => <span className="tabular-nums">{formatRupiah(orderSubtotal(o))}</span> },
  { key: 'method', header: 'Metode Penerimaan', render: (o) => <span className="whitespace-nowrap">{methodLabel(o.method)}</span> },
  { key: 'status', header: 'Status', render: (o) => <StatusBadge meta={ORDER_STATUS_META[o.status]} /> },
  {
    key: 'action',
    header: 'Aksi',
    align: 'right',
    render: (o) => {
      const wa = customerWaLink(o.customerPhone, `Halo ${o.customerName}, kami dari Cafalana Market Flowers terkait pesanan ${o.id}.`);
      const canMove = canUpdate && nextOrderStatuses(o.status, o.method).length > 0;
      return (
        <div className="flex justify-end gap-1">
            <Link to={`${basePath}/pesanan/${o.id}`} className={iconBtn} aria-label={`Lihat detail ${o.id}`} title="Lihat detail">
              <EyeIcon className="h-4 w-4" />
            </Link>
            {canMove && onUpdate &&
          <button type="button" onClick={() => onUpdate(o)} className={iconBtn} aria-label={`Perbarui status ${o.id}`} title="Perbarui status">
                <RefreshCwIcon className="h-4 w-4" />
              </button>
          }
            {wa &&
          <a href={wa} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label={`Hubungi ${o.customerName} via WhatsApp`} title="WhatsApp pelanggan">
                <MessageCircleIcon className="h-4 w-4" />
              </a>
          }
          </div>);

    }
  }];


  return <DataTable columns={columns} rows={orders} rowKey={(o) => o.id} caption="Daftar pesanan" emptyTitle="Tidak ada pesanan" emptyText={emptyText} minWidth={920} />;
}
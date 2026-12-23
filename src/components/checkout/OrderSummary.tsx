import React from 'react';
import { categoryName } from '../../utils/catalog';
import { formatRupiah } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import type { CartLine } from '../../contexts/CartContext';
import type { FulfillmentMethod } from '../../types/orders';

interface OrderSummaryProps {
  items: CartLine[];
  subtotal: number;
  method?: FulfillmentMethod;
  isDelivery: boolean;
  address: string;
  date: string;
  time: string;
  notes: string;
  storeCourierFee: number | null;
}

export function OrderSummary({ items, subtotal, method, isDelivery, address, date, time, notes, storeCourierFee }: OrderSummaryProps) {
  const showFee = method?.id === 'kurir_toko' && storeCourierFee !== null;
  return (
    <section className="rounded-[24px] border border-softgray bg-white p-6" aria-labelledby="summary-title">
      <h2 id="summary-title" className="font-serif text-2xl font-semibold text-charcoal">
        Ringkasan Pesanan
      </h2>
      <ul className="mt-5 divide-y divide-softgray">
        {items.map((i) =>
        <li key={i.lineId} className="flex gap-3 py-4">
            <img src={i.image} alt="" className="h-16 w-14 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-charcoal">{i.name}</p>
              <p className="text-xs text-muted">{categoryName(i.category)}</p>
              <p className="mt-1 text-xs text-muted">
                {i.quantity} × {formatRupiah(i.price)}
              </p>
              {i.customization.length > 0 &&
            <ul className="mt-1.5 space-y-0.5 text-[11px] text-muted">
                  {i.customization.map((c) =>
              <li key={c.key}>
                      <span className="font-medium text-charcoal">{c.label}:</span> {c.value}
                    </li>
              )}
                </ul>
            }
            </div>
            <p className="text-sm font-semibold text-charcoal">{formatRupiah(i.price * i.quantity)}</p>
          </li>
        )}
      </ul>
      <dl className="space-y-2 border-t border-softgray pt-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Metode</dt>
          <dd className="text-right text-charcoal">{method?.customerLabel ?? '—'}</dd>
        </div>
        {isDelivery &&
        <div className="flex justify-between gap-4">
            <dt className="text-muted">Alamat</dt>
            <dd className="max-w-[60%] text-right text-charcoal">{address || '—'}</dd>
          </div>
        }
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Tanggal kebutuhan</dt>
          <dd className="text-right text-charcoal">{date ? `${formatDate(date)}${time ? `, ${time}` : ''}` : '—'}</dd>
        </div>
        {notes &&
        <div className="flex justify-between gap-4">
            <dt className="text-muted">Catatan</dt>
            <dd className="max-w-[60%] text-right text-charcoal">{notes}</dd>
          </div>
        }
      </dl>
      <div className="mt-4 border-t border-softgray pt-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-muted">Subtotal produk</span>
          <span className="font-serif text-2xl font-semibold text-charcoal">{formatRupiah(subtotal)}</span>
        </div>
        <p className="mt-2 text-xs text-muted">
          {showFee ?
          `Estimasi biaya kurir toko mulai ${formatRupiah(storeCourierFee!)}. Biaya final dikonfirmasi melalui WhatsApp.` :
          'Biaya pengiriman akan dikonfirmasi melalui WhatsApp.'}
        </p>
      </div>
    </section>);

}
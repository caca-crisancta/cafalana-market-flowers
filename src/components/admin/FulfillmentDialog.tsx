import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { InfoIcon } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { useStore } from '../../contexts/StoreContext';
import { useBusiness } from '../../contexts/BusinessContext';
import { useAuth } from '../../contexts/AuthContext';
import { FULFILLMENT_STATUS_META, ORDER_STATUS_META, nextOrderStatuses } from '../../utils/status';
import { formatDate } from '../../utils/date';
import { inputClass } from '../../utils/styles';
import type { FulfillmentStatus, Order, OrderStatus } from '../../types/orders';

const DELIVERY_STATUSES: FulfillmentStatus[] = ['belum_dijadwalkan', 'menunggu_konfirmasi', 'menunggu_kurir', 'dalam_pengiriman', 'terkirim', 'tertunda'];
const PICKUP_STATUSES: FulfillmentStatus[] = ['belum_dijadwalkan', 'menunggu_konfirmasi', 'siap_diambil', 'sudah_diambil', 'tertunda'];
const ORDER_SYNC: Partial<Record<FulfillmentStatus, OrderStatus>> = {
  siap_diambil: 'siap_diambil',
  menunggu_kurir: 'menunggu_kurir',
  dalam_pengiriman: 'dalam_pengiriman',
  terkirim: 'selesai',
  sudah_diambil: 'selesai'
};

export function FulfillmentDialog({ order, onClose }: {order: Order | null;onClose: () => void;}) {
  const { updateFulfillment, updateOrderStatus, methods } = useStore();
  const { employees } = useBusiness();
  const { user } = useAuth();
  const couriers = employees.filter((e) => e.position === 'Kurir Toko' && e.status !== 'nonaktif');
  const [status, setStatus] = useState<FulfillmentStatus>('belum_dijadwalkan');
  const [courierName, setCourierName] = useState('');
  const [plannedTime, setPlannedTime] = useState('');
  const [bookingRef, setBookingRef] = useState('');
  const [fee, setFee] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    if (!order) return;
    const f = order.fulfillment;
    setStatus(f.status);
    setCourierName(f.courierName ?? '');
    setPlannedTime(f.plannedTime ?? '');
    setBookingRef(f.bookingRef ?? '');
    setFee(f.fee != null ? String(f.fee) : '');
    setNotes(f.notes ?? '');
    setError('');
  }, [order]);

  if (!order) return null;
  const method = methods.find((m) => m.id === order.method);
  const isPickup = order.method === 'ambil_sendiri';
  const isStore = order.method === 'kurir_toko';
  const options = isPickup ? PICKUP_STATUSES : DELIVERY_STATUSES;

  const validate = (): boolean => {
    if (fee.trim() && (!Number.isFinite(Number(fee)) || Number(fee) < 0)) {
      setError('Biaya pengiriman harus angka dan tidak negatif.');
      return false;
    }
    if (isStore && ['menunggu_kurir', 'dalam_pengiriman', 'terkirim'].includes(status) && !courierName) {
      setError('Pilih kurir toko yang ditugaskan.');
      return false;
    }
    setError('');
    return true;
  };

  const commit = () => {
    if (!user) return;
    updateFulfillment(
      order.id,
      {
        status,
        courierName: courierName || undefined,
        plannedTime: plannedTime || undefined,
        bookingRef: bookingRef.trim() || undefined,
        fee: fee.trim() ? Number(fee) : null,
        notes: notes.trim() || undefined
      },
      user.name
    );
    const target = ORDER_SYNC[status];
    if (target && order.status !== target) {
      if (nextOrderStatuses(order.status, order.method).includes(target)) {
        updateOrderStatus(order.id, target, user.name, 'Disinkronkan dari Pengiriman & Pengambilan');
        toast.success(`Pengiriman diperbarui · status pesanan: ${ORDER_STATUS_META[target].label}`);
      } else {
        toast.info('Detail pengiriman disimpan. Status pesanan tidak diubah karena tahap sebelumnya belum selesai.');
      }
    } else {
      toast.success('Detail pengiriman disimpan');
    }
    setConfirming(false);
    onClose();
  };

  const save = () => {
    if (!validate()) return;
    if ((status === 'terkirim' || status === 'sudah_diambil') && status !== order.fulfillment.status) {
      setConfirming(true);
      return;
    }
    commit();
  };

  return (
    <>
      <Modal
        open={!!order && !confirming}
        onClose={onClose}
        title={`Kelola ${isPickup ? 'Pengambilan' : 'Pengiriman'}`}
        description={`${order.id} · ${order.customerName} · ${method?.label}`}
        footer={
        <>
            <Button variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button onClick={save}>Simpan</Button>
          </>
        }>
        
        <div className="space-y-4">
          <dl className="grid grid-cols-2 gap-3 rounded-lg bg-mist p-3 text-sm">
            <div>
              <dt className="text-xs text-muted">Tanggal diminta</dt>
              <dd className="font-medium text-charcoal">{order.requestedDate ? formatDate(order.requestedDate) : '—'}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Waktu diminta</dt>
              <dd className="font-medium text-charcoal">{order.requestedTime ?? '—'}</dd>
            </div>
            {!isPickup &&
            <div className="col-span-2">
                <dt className="text-xs text-muted">Alamat</dt>
                <dd className="text-charcoal">{order.address ?? '—'}</dd>
              </div>
            }
          </dl>

          {method?.thirdParty &&
          <p className="flex items-start gap-2 rounded-lg bg-info-bg px-3 py-2.5 text-xs leading-relaxed text-info">
              <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" /> Sistem ini tidak terhubung langsung dengan {method.label}. Pesan kurir melalui aplikasinya, lalu catat nomor booking, biaya, dan status yang sudah terverifikasi di sini.
            </p>
          }

          <Field label={isPickup ? 'Status pengambilan' : 'Status pengiriman'} htmlFor="fd-status" required>
            <select id="fd-status" className={inputClass} value={status} onChange={(e) => setStatus(e.target.value as FulfillmentStatus)}>
              {options.map((s) =>
              <option key={s} value={s}>
                  {FULFILLMENT_STATUS_META[s].label}
                </option>
              )}
            </select>
          </Field>

          {isStore &&
          <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Kurir toko" htmlFor="fd-courier">
                <select id="fd-courier" className={inputClass} value={courierName} onChange={(e) => setCourierName(e.target.value)}>
                  <option value="">Belum ditugaskan</option>
                  {couriers.map((c) =>
                <option key={c.id} value={c.name} disabled={c.status === 'cuti'}>
                      {c.name}
                      {c.status === 'cuti' ? ' (cuti)' : ''}
                    </option>
                )}
                </select>
              </Field>
              <Field label="Rencana waktu kirim" htmlFor="fd-time" optional>
                <input id="fd-time" type="time" className={inputClass} value={plannedTime} onChange={(e) => setPlannedTime(e.target.value)} />
              </Field>
            </div>
          }

          {method?.thirdParty &&
          <Field label="Nomor booking / tracking" htmlFor="fd-ref" optional hint="Isi hanya jika sudah tersedia dari aplikasi kurir.">
              <input id="fd-ref" className={inputClass} value={bookingRef} onChange={(e) => setBookingRef(e.target.value)} />
            </Field>
          }

          {!isPickup &&
          <Field label="Biaya pengiriman terkonfirmasi (Rp)" htmlFor="fd-fee" optional>
              <input id="fd-fee" type="number" min={0} step={1000} className={inputClass} value={fee} onChange={(e) => setFee(e.target.value)} />
            </Field>
          }

          <Field label="Catatan operasional" htmlFor="fd-notes" optional>
            <textarea id="fd-notes" rows={2} className={inputClass} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>

          {error &&
          <p className="text-sm font-medium text-danger" role="alert">
              {error}
            </p>
          }
        </div>
      </Modal>
      <ConfirmDialog
        open={confirming}
        title={status === 'terkirim' ? 'Tandai sebagai terkirim?' : 'Tandai sebagai sudah diambil?'}
        message={
        status === 'terkirim' ?
        'Pastikan pengiriman sudah terverifikasi (konfirmasi pelanggan atau bukti dari kurir). Pesanan akan ditandai selesai jika statusnya sudah dalam pengiriman.' :
        'Pastikan pelanggan sudah mengambil pesanan di toko. Pesanan akan ditandai selesai.'
        }
        confirmLabel="Ya, verifikasi"
        tone="success"
        onConfirm={commit}
        onCancel={() => setConfirming(false)} />
      
    </>);

}
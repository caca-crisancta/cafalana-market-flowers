import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { StatusBadge } from '../ui/StatusBadge';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { CRITICAL_ORDER_STATUSES, ORDER_STATUS_META, nextOrderStatuses } from '../../utils/status';
import { inputClass } from '../../utils/styles';
import type { Order, OrderStatus } from '../../types/orders';

const CONFIRM_TEXT: Partial<Record<OrderStatus, string>> = {
  pembayaran_dikonfirmasi: 'Saya sudah memverifikasi bahwa pembayaran benar-benar diterima (bukan hanya berdasarkan pesan WhatsApp).',
  selesai: 'Saya sudah memverifikasi bahwa pesanan telah diterima atau diambil oleh pelanggan.',
  dibatalkan: 'Saya memahami bahwa pesanan yang dibatalkan tidak dapat diaktifkan kembali.'
};

export function StatusUpdateDialog({ order, onClose }: {order: Order | null;onClose: () => void;}) {
  const { updateOrderStatus } = useStore();
  const { user } = useAuth();
  const options = order ? nextOrderStatuses(order.status, order.method) : [];
  const [next, setNext] = useState<OrderStatus | ''>('');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setNext(options[0] ?? '');
    setNote('');
    setConfirmed(false);
    setError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order?.id]);

  const critical = next !== '' && CRITICAL_ORDER_STATUSES.includes(next);

  const save = () => {
    if (!order || !next || !user) return;
    if (critical && !confirmed) {
      setError('Centang konfirmasi terlebih dahulu.');
      return;
    }
    if (next === 'dibatalkan' && !note.trim()) {
      setError('Tuliskan alasan pembatalan.');
      return;
    }
    const ok = updateOrderStatus(order.id, next, user.name, note.trim() || undefined);
    if (ok) {
      toast.success(`Status ${order.id} diperbarui menjadi ${ORDER_STATUS_META[next].label}`);
      onClose();
    } else {
      setError('Perubahan status tidak valid.');
    }
  };

  return (
    <Modal
      open={!!order}
      onClose={onClose}
      title="Perbarui Status Pesanan"
      description={order ? `${order.id} · ${order.customerName}` : undefined}
      size="sm"
      footer={
      options.length > 0 &&
      <>
            <Button variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button variant={next === 'dibatalkan' ? 'danger' : 'primary'} onClick={save}>
              Simpan Status
            </Button>
          </>

      }>
      
      {order &&
      <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted">
            Status saat ini: <StatusBadge meta={ORDER_STATUS_META[order.status]} />
          </div>
          {options.length === 0 ?
        <p className="rounded-lg bg-mist px-3 py-3 text-sm text-muted">Pesanan ini sudah berada di status akhir dan tidak dapat diubah lagi.</p> :

        <>
              <Field label="Status berikutnya" htmlFor="next-status" required hint="Hanya perubahan status yang valid yang ditampilkan.">
                <select
              id="next-status"
              className={inputClass}
              value={next}
              onChange={(e) => {
                setNext(e.target.value as OrderStatus);
                setConfirmed(false);
                setError('');
              }}>
              
                  {options.map((s) =>
              <option key={s} value={s}>
                      {ORDER_STATUS_META[s].label}
                    </option>
              )}
                </select>
              </Field>
              <Field label={next === 'dibatalkan' ? 'Alasan pembatalan' : 'Catatan perubahan'} htmlFor="status-note" optional={next !== 'dibatalkan'} required={next === 'dibatalkan'}>
                <textarea id="status-note" rows={2} className={inputClass} value={note} onChange={(e) => setNote(e.target.value)} />
              </Field>
              {critical &&
          <label className="flex items-start gap-2 rounded-lg bg-warn-bg px-3 py-3 text-sm text-warn">
                  <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#76558F]" />
                  {CONFIRM_TEXT[next as OrderStatus]}
                </label>
          }
              {error &&
          <p className="text-sm font-medium text-danger" role="alert">
                  {error}
                </p>
          }
            </>
        }
        </div>
      }
    </Modal>);

}
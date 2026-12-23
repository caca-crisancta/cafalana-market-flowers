import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Field } from '../ui/Field';
import { useStore, type OrderDetailsPatch } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { inputClass } from '../../utils/styles';
import type { Order } from '../../types/orders';

export function OrderEditDialog({ order, onClose }: {order: Order | null;onClose: () => void;}) {
  const { updateOrderDetails } = useStore();
  const { user } = useAuth();
  const [form, setForm] = useState<OrderDetailsPatch>({});
  const [error, setError] = useState('');

  useEffect(() => {
    if (order) setForm({ recipientName: order.recipientName ?? '', address: order.address ?? '', requestedDate: order.requestedDate ?? '', requestedTime: order.requestedTime ?? '', cardMessage: order.cardMessage ?? '', notes: order.notes ?? '' });
    setError('');
  }, [order]);

  const isPickup = order?.method === 'ambil_sendiri';

  const save = () => {
    if (!order || !user) return;
    if (!isPickup && !(form.address ?? '').trim()) {
      setError('Alamat wajib diisi untuk pesanan yang dikirim.');
      return;
    }
    updateOrderDetails(
      order.id,
      {
        recipientName: form.recipientName?.trim() || undefined,
        address: isPickup ? undefined : form.address?.trim(),
        requestedDate: form.requestedDate || undefined,
        requestedTime: form.requestedTime || undefined,
        cardMessage: form.cardMessage?.trim() || undefined,
        notes: form.notes?.trim() || undefined
      },
      user.name
    );
    toast.success('Detail pesanan diperbarui');
    onClose();
  };

  const bind = (key: keyof OrderDetailsPatch) => ({
    value: form[key] as string ?? '',
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [key]: e.target.value }))
  });

  return (
    <Modal
      open={!!order}
      onClose={onClose}
      title="Edit Detail Pesanan"
      description="Produk dan harga tidak dapat diubah dari sini."
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save}>Simpan Perubahan</Button>
        </>
      }>
      
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Nama penerima" htmlFor="ed-recipient" optional className="sm:col-span-2">
          <input id="ed-recipient" className={inputClass} {...bind('recipientName')} />
        </Field>
        {!isPickup &&
        <Field label="Alamat pengiriman" htmlFor="ed-address" required error={error} className="sm:col-span-2">
            <textarea id="ed-address" rows={2} className={inputClass} {...bind('address')} />
          </Field>
        }
        <Field label="Tanggal diminta" htmlFor="ed-date" optional>
          <input id="ed-date" type="date" className={inputClass} {...bind('requestedDate')} />
        </Field>
        <Field label="Waktu diminta" htmlFor="ed-time" optional>
          <input id="ed-time" type="time" className={inputClass} {...bind('requestedTime')} />
        </Field>
        <Field label="Pesan kartu" htmlFor="ed-card" optional className="sm:col-span-2">
          <textarea id="ed-card" rows={2} className={inputClass} {...bind('cardMessage')} />
        </Field>
        <Field label="Catatan pelanggan" htmlFor="ed-notes" optional className="sm:col-span-2">
          <textarea id="ed-notes" rows={2} className={inputClass} {...bind('notes')} />
        </Field>
      </div>
    </Modal>);

}
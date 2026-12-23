import React, { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Modal } from '../../ui/Modal';
import { Button } from '../../ui/Button';
import { Field } from '../../ui/Field';
import { useBusiness } from '../../../contexts/BusinessContext';
import { useAuth } from '../../../contexts/AuthContext';
import { todayLocal } from '../../../utils/date';
import { inputClass } from '../../../utils/styles';

interface Props {
  open: boolean;
  poNumber?: string;
  onClose: () => void;
}

export function GoodsReceivingDialog({ open, poNumber, onClose }: Props) {
  const { purchaseOrders, recordReceipt } = useBusiness();
  const { user } = useAuth();
  const openPOs = purchaseOrders.filter((p) => p.status === 'dipesan' || p.status === 'sebagian_diterima');
  const [po, setPo] = useState('');
  const [date, setDate] = useState(todayLocal());
  const [received, setReceived] = useState('');
  const [rejected, setRejected] = useState('0');
  const [note, setNote] = useState('');
  const [receivedBy, setReceivedBy] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setPo(poNumber ?? openPOs[0]?.number ?? '');
    setDate(todayLocal());
    setReceived('');
    setRejected('0');
    setNote('');
    setReceivedBy(user?.name ?? '');
    setNotes('');
    setError('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, poNumber]);

  const selected = purchaseOrders.find((p) => p.number === po);
  const remaining = selected ? selected.quantity - selected.receivedQty : 0;

  const save = () => {
    if (!selected) return setError('Pilih pesanan pembelian.');
    if (!note.trim()) return setError('Nomor surat jalan pemasok wajib diisi.');
    const result = recordReceipt({
      poNumber: selected.number,
      date,
      receivedQty: Number(received),
      rejectedQty: Number(rejected) || 0,
      deliveryNote: note.trim(),
      receivedBy: receivedBy.trim() || user!.name,
      notes: notes.trim() || undefined
    });
    if (!result.ok) return setError(result.message);
    toast.success(result.message);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Catat Penerimaan Barang"
      description="Stok hanya bertambah untuk barang yang diterima dan lolos pemeriksaan."
      footer={
      <>
          <Button variant="outline" onClick={onClose}>
            Batal
          </Button>
          <Button onClick={save} disabled={openPOs.length === 0}>
            Simpan Penerimaan
          </Button>
        </>
      }>
      
      {openPOs.length === 0 && !poNumber ?
      <p className="text-sm text-muted">Tidak ada pesanan pembelian yang menunggu penerimaan.</p> :

      <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nomor PO" htmlFor="gr-po" required className="sm:col-span-2">
            <select id="gr-po" className={inputClass} value={po} onChange={(e) => setPo(e.target.value)}>
              {openPOs.map((p) =>
            <option key={p.number} value={p.number}>
                  {p.number} — {p.itemName}
                </option>
            )}
            </select>
          </Field>
          {selected &&
        <dl className="grid grid-cols-3 gap-3 rounded-lg bg-mist p-3 text-sm sm:col-span-2">
              <div>
                <dt className="text-xs text-muted">Dipesan</dt>
                <dd className="font-medium">
                  {selected.quantity} {selected.unit}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Sudah diterima</dt>
                <dd className="font-medium">{selected.receivedQty}</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Sisa</dt>
                <dd className="font-medium">{remaining}</dd>
              </div>
            </dl>
        }
          <Field label="Tanggal diterima" htmlFor="gr-date" required>
            <input id="gr-date" type="date" className={inputClass} value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label="Diterima oleh" htmlFor="gr-by" required>
            <input id="gr-by" className={inputClass} value={receivedBy} onChange={(e) => setReceivedBy(e.target.value)} />
          </Field>
          <Field label="Jumlah diterima" htmlFor="gr-qty" required>
            <input id="gr-qty" type="number" min={1} className={inputClass} value={received} onChange={(e) => setReceived(e.target.value)} />
          </Field>
          <Field label="Rusak / ditolak" htmlFor="gr-rej" required hint="Tidak masuk persediaan.">
            <input id="gr-rej" type="number" min={0} className={inputClass} value={rejected} onChange={(e) => setRejected(e.target.value)} />
          </Field>
          <Field label="No. surat jalan pemasok" htmlFor="gr-note" required className="sm:col-span-2">
            <input id="gr-note" className={inputClass} value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <Field label="Catatan" htmlFor="gr-notes" optional className="sm:col-span-2">
            <textarea id="gr-notes" rows={2} className={inputClass} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
          {error &&
        <p className="text-sm font-medium text-danger sm:col-span-2" role="alert">
              {error}
            </p>
        }
        </div>
      }
    </Modal>);

}
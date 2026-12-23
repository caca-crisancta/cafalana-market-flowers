import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { LockIcon, RotateCcwIcon } from 'lucide-react';
import { PageHeader } from '../../components/dashboard/PageHeader';
import { Panel } from '../../components/dashboard/Panel';
import { Field } from '../../components/ui/Field';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { useStore } from '../../contexts/StoreContext';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { inputClass } from '../../utils/styles';

export function OperationalSettings() {
  const { settings, updateSettings, methods, resetDemo } = useStore();
  const { clear } = useCart();
  const { user } = useAuth();
  const [fee, setFee] = useState(settings.storeCourierFee != null ? String(settings.storeCourierFee) : '');
  const [pickupNote, setPickupNote] = useState(settings.pickupNote);
  const [error, setError] = useState('');
  const [resetOpen, setResetOpen] = useState(false);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (fee.trim() && (!Number.isInteger(Number(fee)) || Number(fee) < 0)) {
      setError('Masukkan angka bulat yang tidak negatif, atau kosongkan.');
      return;
    }
    setError('');
    updateSettings({ storeCourierFee: fee.trim() ? Number(fee) : null, pickupNote: pickupNote.trim() }, user!.name);
    toast.success('Pengaturan operasional disimpan');
  };

  return (
    <div>
      <PageHeader title="Pengaturan Operasional" subtitle="Pengaturan yang memengaruhi proses pemesanan dan pengiriman." />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Panel title="Pengiriman & Checkout">
          <form onSubmit={save} className="space-y-5 p-5">
            <Field
              label="Estimasi biaya kurir toko (Rp)"
              htmlFor="os-fee"
              optional
              error={error}
              hint='Kosongkan agar checkout menampilkan "Biaya pengiriman akan dikonfirmasi melalui WhatsApp."'>
              
              <input id="os-fee" type="number" min={0} step={1000} className={`${inputClass} max-w-xs`} value={fee} onChange={(e) => setFee(e.target.value)} />
            </Field>
            <Field label="Catatan internal pengambilan di toko" htmlFor="os-pickup" optional hint="Panduan untuk tim saat menyerahkan pesanan.">
              <textarea id="os-pickup" rows={3} className={inputClass} value={pickupNote} onChange={(e) => setPickupNote(e.target.value)} />
            </Field>
            <div>
              <p className="text-sm font-medium text-charcoal">Metode aktif</p>
              <p className="mt-1 text-sm text-muted">{methods.filter((m) => m.enabled).map((m) => m.label).join(', ') || 'Tidak ada'}</p>
              <Link to="/admin/pengiriman" className="mt-1 inline-block text-sm font-medium text-plum hover:underline">
                Atur di Pengiriman & Pengambilan →
              </Link>
            </div>
            <Button type="submit">Simpan Pengaturan</Button>
          </form>
        </Panel>

        <div className="space-y-6">
          <Panel title="Di luar wewenang Admin">
            <ul className="space-y-2 p-5 text-sm text-muted">
              {['Laporan keuangan & laba rugi', 'Informasi gaji karyawan', 'Syarat keuangan pemasok', 'Pengaturan bisnis tingkat Owner', 'Pengelolaan hak akses pengguna'].map((t) =>
              <li key={t} className="flex items-center gap-2">
                  <LockIcon className="h-3.5 w-3.5 text-mauve" aria-hidden="true" /> {t}
                </li>
              )}
            </ul>
          </Panel>
          <Panel title="Data Demo">
            <div className="p-5">
              <p className="text-sm text-muted">Kembalikan produk, harga, pesanan, dan metode pengiriman ke data contoh awal.</p>
              <Button variant="outline" className="mt-4" icon={<RotateCcwIcon className="h-4 w-4" />} onClick={() => setResetOpen(true)}>
                Reset Data Demo
              </Button>
            </div>
          </Panel>
        </div>
      </div>
      <ConfirmDialog
        open={resetOpen}
        title="Reset data demo?"
        message="Semua perubahan pada produk, harga, pesanan, dan pengaturan toko di browser ini akan dikembalikan ke data contoh. Keranjang juga akan dikosongkan."
        confirmLabel="Reset"
        tone="danger"
        onConfirm={() => {
          resetDemo();
          clear();
          setResetOpen(false);
          toast.success('Data demo dikembalikan');
        }}
        onCancel={() => setResetOpen(false)} />
      
    </div>);

}
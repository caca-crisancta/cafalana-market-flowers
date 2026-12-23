import { Link } from 'react-router-dom';
import { AlertCircleIcon, CheckCircle2Icon, InfoIcon, MessageCircleIcon, ShoppingBagIcon } from 'lucide-react';
import { Field } from '../components/ui/Field';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { OrderSummary } from '../components/checkout/OrderSummary';
import { useCheckoutForm } from '../hooks/useCheckoutForm';
import { useCart } from '../contexts/CartContext';
import { inputClass } from '../utils/styles';
import { todayLocal } from '../utils/date';

export function Checkout() {
  const f = useCheckoutForm();
  const { clear, items } = useCart();

  if (f.opened) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ok-bg text-ok">
          <CheckCircle2Icon className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 font-serif text-4xl font-medium text-charcoal">WhatsApp sudah dibuka</h1>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted">
          Pesananmu <strong className="text-charcoal">belum terkirim</strong> sampai kamu menekan tombol <strong className="text-charcoal">Kirim</strong> di WhatsApp. Setelah terkirim, tim Cafalana akan mengonfirmasi ketersediaan produk, biaya pengiriman, dan total pembayaran.
        </p>
        <p className="mt-4 text-xs text-muted">Kode referensi internal: {f.opened.orderId}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={f.opened.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-botanical px-6 text-sm font-medium text-white hover:bg-botanical/90">
            <MessageCircleIcon className="h-4 w-4" /> Buka WhatsApp Lagi
          </a>
          {items.length > 0 &&
          <button type="button" onClick={clear} className="h-11 rounded-full border border-softgray bg-white px-6 text-sm font-medium text-charcoal hover:border-plum/40">
              Kosongkan Keranjang
            </button>
          }
          <Link to="/" className="inline-flex h-11 items-center rounded-full px-6 text-sm font-medium text-plum hover:bg-mist">
            Kembali ke Beranda
          </Link>
        </div>
        <p className="mt-6 text-xs text-muted">Keranjangmu tetap tersimpan jika kamu perlu kembali.</p>
      </div>);

  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-24 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mist text-plum">
          <ShoppingBagIcon className="h-7 w-7" aria-hidden="true" />
        </span>
        <h1 className="mt-5 font-serif text-3xl font-semibold text-charcoal">Keranjangmu Masih Kosong</h1>
        <p className="mt-2 text-sm text-muted">Yuk, temukan rangkaian bunga yang cocok untuk momen istimewamu.</p>
        <Link to="/katalog" className="mt-6 inline-flex h-11 items-center rounded-full bg-plum px-6 text-sm font-medium text-white">
          Jelajahi Katalog
        </Link>
      </div>);

  }

  const v = f.values;
  const e = f.errors;

  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">
        <h1 className="font-serif text-5xl font-medium tracking-tight text-charcoal">Checkout</h1>
        <p className="mt-2 text-sm text-muted">Lengkapi data di bawah. Ringkasan pesanan akan dikirim melalui WhatsApp Business Cafalana.</p>

        <form onSubmit={f.submit} noValidate className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-10">
            {f.unavailableCount > 0 &&
            <p className="flex items-start gap-2 rounded-xl bg-warn-bg px-4 py-3 text-sm text-warn" role="status">
                <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" /> {f.unavailableCount} produk di keranjang sedang tidak tersedia dan tidak akan disertakan.
              </p>
            }
            {e.items && <p className="rounded-xl bg-danger-bg px-4 py-3 text-sm text-danger" role="alert">{e.items}</p>}

            <fieldset>
              <legend className="font-serif text-2xl font-semibold text-charcoal">Data Pemesan</legend>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Nama pemesan" htmlFor="co-customerName" required error={e.customerName}>
                  <input id="co-customerName" className={inputClass} value={v.customerName} onChange={(ev) => f.set('customerName', ev.target.value)} aria-invalid={!!e.customerName} autoComplete="name" />
                </Field>
                <Field label="Nomor WhatsApp" htmlFor="co-customerPhone" required error={e.customerPhone} hint="Contoh: 081234567890">
                  <input id="co-customerPhone" type="tel" inputMode="tel" className={inputClass} value={v.customerPhone} onChange={(ev) => f.set('customerPhone', ev.target.value)} aria-invalid={!!e.customerPhone} autoComplete="tel" />
                </Field>
                <Field label="Nama penerima" htmlFor="co-recipientName" optional className="sm:col-span-2">
                  <input id="co-recipientName" className={inputClass} value={v.recipientName} onChange={(ev) => f.set('recipientName', ev.target.value)} />
                </Field>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-serif text-2xl font-semibold text-charcoal">Metode Penerimaan</legend>
              {f.enabledMethods.length === 0 ?
              <p className="mt-4 text-sm text-muted">Metode penerimaan sedang tidak tersedia. Silakan hubungi kami melalui WhatsApp.</p> :

              <div className="mt-5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Metode penerimaan">
                  {f.enabledMethods.map((m, idx) => {
                  const selected = v.method === m.id;
                  return (
                    <label
                      key={m.id}
                      className={`flex cursor-pointer gap-3 rounded-xl border p-4 transition-colors duration-150 ${selected ? 'border-plum bg-mist' : 'border-softgray bg-white hover:border-plum/40'}`}>
                      
                        <input
                        id={idx === 0 ? 'co-method' : undefined}
                        type="radio"
                        name="method"
                        value={m.id}
                        checked={selected}
                        onChange={() => f.set('method', m.id)}
                        className="mt-1 h-4 w-4 accent-[#76558F]" />
                      
                        <span>
                          <span className="block text-sm font-medium text-charcoal">{m.customerLabel}</span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-muted">{m.description}</span>
                        </span>
                      </label>);

                })}
                </div>
              }
              {e.method && <p className="mt-2 text-xs font-medium text-danger">{e.method}</p>}
              {f.method?.thirdParty &&
              <p className="mt-3 flex items-start gap-2 rounded-xl bg-info-bg px-4 py-3 text-xs leading-relaxed text-info">
                  <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" /> Ketersediaan {f.method.label}, biaya kurir, dan pemesanan kurir akan dikonfirmasi oleh tim kami melalui WhatsApp. Kurir belum dipesan secara otomatis.
                </p>
              }
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {f.isDelivery &&
                <Field label="Alamat pengiriman" htmlFor="co-address" required error={e.address} className="sm:col-span-2">
                    <textarea id="co-address" rows={3} className={inputClass} value={v.address} onChange={(ev) => f.set('address', ev.target.value)} aria-invalid={!!e.address} autoComplete="street-address" />
                  </Field>
                }
                <Field label={f.isDelivery ? 'Tanggal pengiriman' : 'Tanggal pengambilan'} htmlFor="co-date" optional error={e.date}>
                  <input id="co-date" type="date" min={todayLocal()} className={inputClass} value={v.date} onChange={(ev) => f.set('date', ev.target.value)} aria-invalid={!!e.date} />
                </Field>
                <Field label="Waktu yang diinginkan" htmlFor="co-time" optional>
                  <input id="co-time" type="time" className={inputClass} value={v.time} onChange={(ev) => f.set('time', ev.target.value)} />
                </Field>
              </div>
            </fieldset>

            <fieldset>
              <legend className="font-serif text-2xl font-semibold text-charcoal">Pesan & Catatan</legend>
              <div className="mt-5 grid gap-4">
                <Field label="Pesan kartu ucapan" htmlFor="co-card" optional>
                  <textarea id="co-card" rows={2} maxLength={300} className={inputClass} value={v.cardMessage} onChange={(ev) => f.set('cardMessage', ev.target.value)} />
                </Field>
                <Field label="Catatan tambahan" htmlFor="co-notes" optional>
                  <textarea id="co-notes" rows={3} maxLength={500} className={inputClass} value={v.notes} onChange={(ev) => f.set('notes', ev.target.value)} />
                </Field>
              </div>
            </fieldset>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <OrderSummary
              items={f.availableItems}
              subtotal={f.subtotal}
              method={f.method}
              isDelivery={f.isDelivery}
              address={v.address}
              date={v.date}
              time={v.time}
              notes={v.notes}
              storeCourierFee={f.storeCourierFee} />
            
            <button type="submit" className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-plum text-sm font-medium text-white transition-colors duration-150 hover:bg-plum-dark">
              <MessageCircleIcon className="h-4 w-4" aria-hidden="true" /> Lanjut ke WhatsApp
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted">
              Pesan tidak dikirim otomatis. Kamu akan melihat ringkasannya terlebih dahulu, lalu menekan <strong>Kirim</strong> sendiri di WhatsApp.
            </p>
          </div>
        </form>
      </div>

      <Modal
        open={!!f.review}
        onClose={() => f.setReview(null)}
        title="Periksa pesan WhatsApp"
        description="Pesan berikut akan muncul di WhatsApp ke 081973863407."
        size="lg"
        footer={
        <>
            <Button variant="outline" onClick={() => f.setReview(null)}>
              Ubah Data
            </Button>
            <Button onClick={f.openWhatsApp} icon={<MessageCircleIcon className="h-4 w-4" />} className="bg-botanical hover:bg-botanical/90">
              Buka WhatsApp
            </Button>
          </>
        }>
        
        <p className="mb-3 flex items-start gap-2 rounded-lg bg-warn-bg px-3 py-2 text-xs text-warn">
          <InfoIcon className="mt-0.5 h-4 w-4 shrink-0" /> Setelah WhatsApp terbuka, tekan tombol Kirim agar pesananmu diterima tim Cafalana.
        </p>
        <pre className="max-h-[50vh] overflow-auto whitespace-pre-wrap rounded-xl bg-mist p-4 font-sans text-xs leading-relaxed text-charcoal">{f.review?.message}</pre>
      </Modal>
    </div>);

}
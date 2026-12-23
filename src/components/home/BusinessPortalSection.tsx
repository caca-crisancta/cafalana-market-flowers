import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3Icon, CheckIcon, ClipboardListIcon, LockIcon } from 'lucide-react';

const portals = [
{
  title: 'Admin',
  icon: ClipboardListIcon,
  description: 'Kelola pesanan pelanggan, harga produk, metode pengiriman, pengambilan pesanan, dan aktivitas operasional harian.',
  features: ['Kelola harga dan informasi produk.', 'Pantau pesanan masuk.', 'Perbarui status pesanan.', 'Atur pengiriman dan pengambilan.', 'Lihat riwayat pesanan online.'],
  cta: 'Masuk sebagai Admin',
  to: '/admin/login'
},
{
  title: 'Manager & Owner',
  icon: BarChart3Icon,
  description: 'Akses informasi bisnis, laporan keuangan, pengadaan barang, data karyawan, laporan operasional, dan informasi pemasok.',
  features: ['Laporan keuangan harian dan bulanan.', 'Pengelolaan pengadaan barang.', 'Pengelolaan data karyawan.', 'Laporan operasional.', 'Informasi pemasok.', 'Integrasi Google Sheets.'],
  cta: 'Masuk ke Dashboard Manajemen',
  to: '/manajemen/login'
}];


export function BusinessPortalSection() {
  return (
    <section className="bg-ivory" aria-labelledby="portal-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center gap-4 pt-16" aria-hidden="true">
          <span className="h-px flex-1 bg-softgray" />
          <span className="font-deco text-sm text-mauve">untuk tim Cafalana</span>
          <span className="h-px flex-1 bg-softgray" />
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-5 pb-20 pt-12 sm:px-8 lg:pb-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-plum">Cafalana Business Portal</p>
          <h2 id="portal-title" className="mt-3 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
            Kelola Bisnis Cafalana dengan Lebih Mudah
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted">
            Area khusus untuk membantu tim Cafalana Market Flowers mengelola pesanan, operasional, keuangan, pengadaan, dan informasi bisnis dalam satu sistem.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {portals.map((p) =>
          <article key={p.title} className="flex flex-col rounded-2xl border border-softgray bg-white p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-plum">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-charcoal">{p.title}</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">{p.description}</p>
              <ul className="mt-5 space-y-2 border-t border-softgray pt-5">
                {p.features.map((f) =>
              <li key={f} className="flex items-start gap-2 text-sm text-charcoal">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                    {f}
                  </li>
              )}
              </ul>
              <Link to={p.to} className="mt-auto pt-7">
                <span className="flex h-11 w-full items-center justify-center rounded-lg bg-plum text-sm font-medium text-white transition-colors duration-150 hover:bg-plum-dark">{p.cta}</span>
              </Link>
            </article>
          )}
        </div>
        <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted">
          <LockIcon className="h-3.5 w-3.5" aria-hidden="true" /> Akses terbatas untuk personel Cafalana yang berwenang.
        </p>
      </div>
    </section>);

}
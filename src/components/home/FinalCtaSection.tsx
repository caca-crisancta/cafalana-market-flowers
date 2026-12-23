import React from 'react';
import {
  TruckIcon,
  CreditCardIcon,
  BadgeCheckIcon,
  ArrowRightIcon,
  MessageCircleIcon,
} from 'lucide-react';

import { useSectionNav } from '../../hooks/useSectionNav';
import { siteImages } from '../../data/siteImages';
import { INQUIRY_MESSAGE, waLink } from '../../utils/whatsapp';

export function FinalCtaSection() {
  const go = useSectionNav();

  return (
    <section
      id="kontak"
      className="cafalana-promo-section relative"
      aria-labelledby="cta-title"
    >

      {/* Scallop bagian atas */}
      <div className="scallop-top" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:px-8 lg:pb-24">

        {/* Informasi layanan */}
        <div className="grid grid-cols-1 gap-8 border-b border-plum/10 pb-10 sm:grid-cols-3">

          <div className="flex items-center gap-4">
            <TruckIcon className="h-8 w-8 text-plum" />

            <div>
              <h3 className="font-semibold text-charcoal">
                Free Delivery
              </h3>
              <p className="text-xs text-muted">
                Pengiriman bunga dengan aman dan praktis.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <CreditCardIcon className="h-8 w-8 text-plum" />

            <div>
              <h3 className="font-semibold text-charcoal">
                Safe Payment
              </h3>
              <p className="text-xs text-muted">
                Pembayaran mudah dan terpercaya.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <BadgeCheckIcon className="h-8 w-8 text-plum" />

            <div>
              <h3 className="font-semibold text-charcoal">
                Friendly Services
              </h3>
              <p className="text-xs text-muted">
                Pelayanan ramah untuk setiap pelanggan.
              </p>
            </div>
          </div>

        </div>

        {/* Promo cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {/* Promo pertama */}
          <div className="promo-flower-card">

            <img
              src={siteImages.hero}
              alt="Rangkaian bunga pilihan Cafalana"
              className="promo-flower-image"
            />

            <div className="promo-flower-content">
              <p className="text-xs font-semibold uppercase tracking-wider">
                Special Collection
              </p>

              <h2 className="mt-2 font-serif text-2xl font-semibold">
                Big Sale Live
              </h2>

              <p className="mt-2 text-sm">
                Temukan rangkaian bunga cantik
                untuk setiap momen spesial.
              </p>

              <button
                onClick={() => go('/#katalog')}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2 text-xs font-medium text-white hover:bg-plum-dark"
              >
                Shop Now <ArrowRightIcon size={14} />
              </button>
            </div>

          </div>

          {/* Promo kedua */}
          <div className="promo-flower-card">

            <img
              src={siteImages.about}
              alt="Koleksi buket bunga Cafalana"
              className="promo-flower-image"
            />

            <div className="promo-flower-content">
              <p className="text-xs font-semibold uppercase tracking-wider">
                Customer Favorite
              </p>

              <h2 className="mt-2 font-serif text-2xl font-semibold">
                Discover Our Most Loved
              </h2>

              <p className="mt-2 text-sm">
                Pilih buket favorit dan buat
                orang tersayang tersenyum.
              </p>

              <a
                href={waLink(INQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-plum px-5 py-2 text-xs font-medium text-white hover:bg-plum-dark"
              >
                <MessageCircleIcon size={14} />
                Pesan Sekarang
              </a>
            </div>

          </div>

        </div>

      </div>

      {/* Scallop bagian bawah */}
      <div className="scallop-bottom" />

    </section>
  );
}
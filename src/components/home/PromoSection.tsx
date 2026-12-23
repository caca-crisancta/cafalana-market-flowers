import React from 'react';
import { Link } from 'react-router-dom';
import {
  TruckIcon,
  CreditCardIcon,
  BadgeCheckIcon,
  ArrowRightIcon
} from 'lucide-react';
import { categories } from '../../data/categories';

export function PromoSection() {
  const firstCategory = categories[0];
  const secondCategory = categories[4] || categories[1];

  const benefits = [
    {
      icon: TruckIcon,
      title: 'Free Delivery',
      description: 'Pengiriman aman untuk setiap rangkaian bunga.'
    },
    {
      icon: CreditCardIcon,
      title: 'Safe Payment',
      description: 'Pembayaran mudah dan aman.'
    },
    {
      icon: BadgeCheckIcon,
      title: 'Friendly Service',
      description: 'Pelayanan ramah untuk setiap pelanggan.'
    }
  ];

  return (
    <section className="cafalana-promo">
      <div className="promo-scallop promo-scallop-top" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">

        {/* BENEFITS */}
        <div className="grid grid-cols-1 gap-6 border-b border-plum/15 pb-8 sm:grid-cols-3">

          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-plum/10 text-plum">
                  <Icon size={22} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-charcoal">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>

        {/* PROMOTION CARDS */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">

          {[firstCategory, secondCategory].filter(Boolean).map((category, index) => (
            <Link
              key={category.slug}
              to={`/katalog?kategori=${category.slug}`}
              className="promo-card group"
            >
              <div className="relative z-10 max-w-[65%]">

                <span className="text-[10px] font-semibold uppercase tracking-widest text-plum">
                  {index === 0 ? 'Special Collection' : 'Cafalana Favorite'}
                </span>

                <h3 className="mt-2 font-serif text-2xl font-semibold leading-tight text-charcoal">
                  {index === 0
                    ? 'Temukan Rangkaian Istimewa'
                    : 'Bunga Pilihan untuk Momen Berharga'}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {index === 0
                    ? 'Berikan kesan indah melalui rangkaian bunga pilihan kami.'
                    : 'Temukan koleksi bunga yang dirangkai sepenuh hati.'}
                </p>

                <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-plum px-4 py-2 text-xs font-medium text-white transition-all group-hover:bg-plum-dark">
                  Lihat Koleksi
                  <ArrowRightIcon size={14} />
                </span>

              </div>

              <img
                src={category.image}
                alt={category.name}
                className="promo-card-image"
              />

            </Link>
          ))}

        </div>

      </div>

      <div className="promo-scallop promo-scallop-bottom" />
    </section>
  );
}
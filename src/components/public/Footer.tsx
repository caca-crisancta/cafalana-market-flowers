import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircleIcon } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useSectionNav } from '../../hooks/useSectionNav';
import { publicNav } from '../../data/siteContent';
import { categories } from '../../data/categories';
import { WA_DISPLAY, waLink } from '../../utils/whatsapp';

export function Footer() {
  const go = useSectionNav();
  return (
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_1fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/70">
            Rangkaian bunga untuk menemani setiap cerita, merayakan kebahagiaan, dan menyampaikan perasaan dengan cara yang istimewa.
          </p>
          <p className="mt-5 font-deco text-lg text-blush">Setiap Bunga Punya Cerita, Setiap Momen Punya Makna.</p>
        </div>
        <nav aria-label="Navigasi footer">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Navigasi</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {publicNav.map((item) =>
            <li key={item.to}>
                <a
                href={item.to}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.to);
                }}
                className="transition-colors duration-150 hover:text-blush">
                
                  {item.label}
                </a>
              </li>
            )}
          </ul>
        </nav>
        <nav aria-label="Kategori">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Kategori</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) =>
            <li key={c.slug}>
                <Link to={`/katalog?kategori=${c.slug}`} className="transition-colors duration-150 hover:text-blush">
                  {c.name}
                </Link>
              </li>
            )}
          </ul>
        </nav>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Kontak</h2>
          <p className="mt-4 text-sm text-white/70">WhatsApp Business</p>
          <p className="mt-1 font-serif text-2xl text-white">{WA_DISPLAY}</p>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-plum transition-colors duration-150 hover:bg-blush">
            
            <MessageCircleIcon className="h-4 w-4" aria-hidden="true" /> Chat via WhatsApp
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 sm:px-8">
          <p className="text-xs text-white/60">© 2026 Cafalana Market Flowers. All rights reserved.</p>
          <Link to="/staff/login" className="text-[11px] text-white/45 transition-colors hover:text-blush">
            Login Staf
          </Link>
        </div>
      </div>
    </footer>);

}
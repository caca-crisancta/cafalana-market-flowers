import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MenuIcon, SearchIcon, ShoppingBagIcon, XIcon, MessageCircleIcon } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { useCart } from '../../contexts/CartContext';
import { useStorefront } from '../../contexts/StorefrontContext';
import { useSectionNav } from '../../hooks/useSectionNav';
import { publicNav } from '../../data/siteContent';
import { INQUIRY_MESSAGE, waLink } from '../../utils/whatsapp';

const EASE = [0.23, 1, 0.32, 1] as const;

export function Navbar() {
  const { count } = useCart();
  const { setCartOpen, setSearchOpen } = useStorefront();
  const go = useSectionNav();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const solid = scrolled || location.pathname !== '/';
  const orderNow = () => go(location.pathname === '/' ? '/#katalog' : '/katalog');
  const isActive = (to: string) => to === '/katalog' ? location.pathname.startsWith('/katalog') : to === '/' ? location.pathname === '/' && !location.hash : location.pathname === '/' && location.hash === to.slice(1);

  const handleNav = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    setMenuOpen(false);
    go(to);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200 ease-out ${
      solid ? 'border-b border-softgray bg-ivory/95 backdrop-blur' : 'border-b border-transparent bg-transparent'}`
      }>
      
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8" aria-label="Navigasi utama">
        <Link to="/" onClick={(e) => handleNav(e, '/')} aria-label="Cafalana Market Flowers — Beranda">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 xl:flex">
          {publicNav.map((item) =>
          <li key={item.to}>
              <a
              href={item.to}
              onClick={(e) => handleNav(e, item.to)}
              className={`rounded-full px-3 py-2 text-sm transition-colors duration-150 ${isActive(item.to) ? 'text-plum font-medium' : 'text-charcoal/80 hover:text-plum'}`}>
              
                {item.label}
              </a>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="rounded-full p-2.5 text-charcoal transition-colors duration-150 hover:bg-mist hover:text-plum"
            aria-label="Cari produk">
            
            <SearchIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative rounded-full p-2.5 text-charcoal transition-colors duration-150 hover:bg-mist hover:text-plum"
            aria-label={`Buka keranjang, ${count} item`}>
            
            <ShoppingBagIcon className="h-5 w-5" />
            {count > 0 &&
            <span className="absolute right-0.5 top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-plum px-1 text-[10px] font-semibold text-white">
                {count > 99 ? '99+' : count}
              </span>
            }
          </button>
          <button
            type="button"
            onClick={orderNow}
            className="ml-2 hidden h-10 items-center rounded-full bg-plum px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-plum-dark sm:inline-flex">
            
            Pesan Sekarang
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="rounded-full p-2.5 text-charcoal transition-colors duration-150 hover:bg-mist xl:hidden"
            aria-label="Buka menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu">
            
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen &&
        <div className="fixed inset-0 z-[60] xl:hidden">
            <motion.div
            className="absolute inset-0 bg-charcoal/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true" />
          
            <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
            className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-ivory"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: EASE }}>
            
              <div className="flex h-[72px] items-center justify-between border-b border-softgray px-5">
                <Logo size="sm" />
                <button type="button" onClick={() => setMenuOpen(false)} className="rounded-full p-2.5 hover:bg-mist" aria-label="Tutup menu" autoFocus>
                  <XIcon className="h-5 w-5" />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto px-3 py-4">
                {publicNav.map((item) =>
              <li key={item.to}>
                    <a
                  href={item.to}
                  onClick={(e) => handleNav(e, item.to)}
                  className="block rounded-lg px-3 py-3 font-serif text-2xl text-charcoal transition-colors duration-150 hover:bg-mist hover:text-plum">
                  
                      {item.label}
                    </a>
                  </li>
              )}
              </ul>
              <div className="space-y-2 border-t border-softgray p-5">
                <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  orderNow();
                }}
                className="flex h-12 w-full items-center justify-center rounded-full bg-plum text-sm font-medium text-white">
                
                  Pesan Sekarang
                </button>
                <a
                href={waLink(INQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-softgray bg-white text-sm font-medium text-charcoal">
                
                  <MessageCircleIcon className="h-4 w-4" /> Chat via WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        }
      </AnimatePresence>
    </header>);

}
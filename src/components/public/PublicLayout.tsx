import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { CartDrawer } from './CartDrawer';
import { SearchOverlay } from './SearchOverlay';
import { ProductDetailModal } from './ProductDetailModal';
import { FloatingWhatsApp } from './FloatingWhatsApp';

export function PublicLayout() {
  return (
    <div className="min-h-screen w-full bg-ivory">
      <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-plum">
        Lewati ke konten
      </a>
      <Navbar />
      <main id="konten">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <ProductDetailModal />
      <FloatingWhatsApp />
    </div>);

}
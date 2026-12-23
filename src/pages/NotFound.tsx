import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/ui/Logo';

export function NotFound() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-ivory px-5 text-center">
      <Logo />
      <p className="mt-10 font-serif text-7xl text-plum">404</p>
      <h1 className="mt-2 font-serif text-3xl text-charcoal">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-sm text-muted">Halaman yang kamu cari mungkin sudah dipindahkan.</p>
      <Link to="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-plum px-6 text-sm font-medium text-white">
        Kembali ke Beranda
      </Link>
    </div>);

}
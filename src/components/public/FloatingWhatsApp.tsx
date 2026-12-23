import React from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircleIcon } from 'lucide-react';
import { useStorefront } from '../../contexts/StorefrontContext';
import { INQUIRY_MESSAGE, waLink } from '../../utils/whatsapp';

export function FloatingWhatsApp() {
  const { cartOpen, activeProductId } = useStorefront();
  const location = useLocation();
  if (location.pathname.startsWith('/checkout') || cartOpen || activeProductId) return null;
  return (
    <a
      href={waLink(INQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-botanical text-white shadow-lg transition-transform duration-150 ease-out hover:scale-105 active:scale-95"
      aria-label="Konsultasi via WhatsApp">
      
      <MessageCircleIcon className="h-6 w-6" />
    </a>);

}
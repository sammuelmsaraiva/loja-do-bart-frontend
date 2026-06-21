'use client';

import { MessageCircle } from 'lucide-react';
import { linkWhatsApp } from '@/lib/config';

export default function WhatsAppFloat() {
  return (
    <a
      href={linkWhatsApp('Olá, vim pelo site e gostaria de falar com vocês.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-lg shadow-black/40 hover:bg-gold-bright transition-colors"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

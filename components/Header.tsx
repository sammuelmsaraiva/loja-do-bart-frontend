'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { linkWhatsApp } from '@/lib/config';

const NAV = [
  { label: 'Destaques', href: '#destaques' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Capinhas', href: '#capinhas' },
  { label: 'Assistência', href: '#assistencia' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Avaliações', href: '#avaliacoes' },
  { label: 'Fazer Pedido', href: '#contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink/90 backdrop-blur-md border-b border-ink-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#topo" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Loja do Bart" width={40} height={40} className="rounded-full" priority />
          <span className="font-display text-bone text-sm tracking-widest2 uppercase hidden sm:block">
            Loja do Bart
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-bone-muted hover:text-gold-bright transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={linkWhatsApp('Olá, vim pelo site e gostaria de um orçamento.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-gold/40 px-5 py-2.5 text-sm text-gold-bright hover:bg-gold hover:text-ink transition-colors"
          >
            Falar no WhatsApp
          </a>
        </div>

        <button
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          className="lg:hidden text-bone"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-ink border-t border-ink-line px-6 py-6 flex flex-col gap-5">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-base text-bone-muted hover:text-gold-bright transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href={linkWhatsApp('Olá, vim pelo site e gostaria de um orçamento.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gold text-ink px-5 py-3 text-sm font-medium"
          >
            Falar no WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}

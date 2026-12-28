'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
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
  const { scrollY } = useScroll();
  const [rolou, setRolou] = useState(false);
  const [escondido, setEscondido] = useState(false);
  const [open, setOpen] = useState(false);
  const [ativo, setAtivo] = useState('');

  // Some ao descer, volta ao subir.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const anterior = scrollY.getPrevious() ?? 0;
    setRolou(y > 24);
    setEscondido(y > 400 && y > anterior + 2 && !open);
    if (y < anterior - 2) setEscondido(false);
  });

  // Marca a seção que está na tela.
  useEffect(() => {
    const secoes = NAV.map((n) => document.querySelector(n.href)).filter(Boolean) as Element[];
    const io = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setAtivo('#' + e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    secoes.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      animate={{ y: escondido ? -110 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <div
        className={`mx-auto flex h-16 items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-6 ${
          rolou
            ? 'max-w-6xl border border-ink-line/80 bg-ink/70 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl'
            : 'max-w-7xl border border-transparent bg-transparent'
        }`}
      >
        <a href="#topo" className="flex items-center gap-3">
          <Image src="/logo.png" alt="Loja do Bart" width={38} height={38} className="rounded-full" priority />
          <span className="hidden font-display text-sm uppercase tracking-widest2 text-bone sm:block">Loja do Bart</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                ativo === item.href ? 'text-ink' : 'text-bone-muted hover:text-bone'
              }`}
            >
              {ativo === item.href && (
                <motion.span
                  layoutId="nav-ativo"
                  className="absolute inset-0 rounded-full bg-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={linkWhatsApp('Olá, vim pelo site e gostaria de um orçamento.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-full border border-gold/40 px-5 py-2.5 text-sm text-gold-bright transition-colors hover:bg-gold hover:text-ink"
          >
            Falar no WhatsApp
          </a>
        </div>

        <button
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full text-bone lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl border border-ink-line bg-ink/95 p-4 backdrop-blur-xl lg:hidden"
          >
            {NAV.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 * i }}
                className={`rounded-2xl px-4 py-3 text-base transition-colors ${
                  ativo === item.href ? 'bg-gold/10 text-gold-bright' : 'text-bone-muted hover:text-bone'
                }`}
              >
                {item.label}
              </motion.a>
            ))}
            <a
              href={linkWhatsApp('Olá, vim pelo site e gostaria de um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink"
            >
              Falar no WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

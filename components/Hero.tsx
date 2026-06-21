'use client';

import { motion } from 'framer-motion';
import { linkWhatsApp } from '@/lib/config';
import { PhoneIcon, WatchIcon, EarbudsIcon } from './icons/BrandIcons';

const trust = ['Aparelhos originais', 'Garantia por escrito', 'Entrega no mesmo dia'];

export default function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden bg-ink bg-grain pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">
            Teresina · PI
          </span>

          <h1 className="font-display text-bone mt-5 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4rem] font-medium">
            Seu próximo
            <br />
            smartphone está
            <br />
            <span className="text-gold-bright">aqui.</span>
          </h1>

          <p className="mt-6 max-w-md text-base sm:text-lg text-bone-muted">
            Venda de celulares, acessórios e assistência técnica especializada — com
            transparência do orçamento à garantia.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#catalogo"
              className="inline-flex items-center rounded-full bg-gold text-ink px-7 py-3.5 text-sm font-medium hover:bg-gold-bright transition-colors"
            >
              Ver catálogo
            </a>
            <a
              href={linkWhatsApp('Olá, gostaria de solicitar um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-ink-line px-7 py-3.5 text-sm font-medium text-bone hover:border-gold/50 hover:text-gold-bright transition-colors"
            >
              Solicitar orçamento
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3">
            {trust.map((t, i) => (
              <span key={t} className="flex items-center gap-3 font-mono text-xs text-bone-muted">
                {i > 0 && <span className="hidden sm:inline text-ink-line">/</span>}
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl" />

          <div className="absolute inset-0 rounded-full border border-gold/25 [animation:spin_38s_linear_infinite]">
            {Array.from({ length: 36 }).map((_, i) => (
              <span
                key={i}
                className="absolute left-1/2 top-1/2 h-2 w-px bg-gold/40 origin-bottom"
                style={{ transform: `rotate(${i * 10}deg) translateY(-49%)` }}
              />
            ))}
          </div>

          <div className="absolute inset-[10%] rounded-full border border-ink-line bg-ink-soft/60" />

          <div className="absolute inset-[22%] rounded-full border border-gold/30 flex items-center justify-center">
            <div className="grid grid-cols-2 gap-6 text-gold-bright">
              <WatchIcon className="h-10 w-10 sm:h-12 sm:w-12" />
              <PhoneIcon className="h-10 w-10 sm:h-12 sm:w-12" />
              <EarbudsIcon className="h-10 w-10 sm:h-12 sm:w-12 col-span-2 justify-self-center" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

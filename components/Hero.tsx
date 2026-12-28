'use client';

import { motion } from 'framer-motion';
import { linkWhatsApp } from '@/lib/config';
import Image from 'next/image';
import { PhoneIcon, EarbudsIcon } from './icons/BrandIcons';
import { produtos, type Categoria } from '@/lib/data';

function precoMinimo(categoria: Categoria) {
  const menor = Math.min(...produtos.filter((p) => p.categoria === categoria).map((p) => p.preco));
  return menor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
}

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

          <div className="absolute inset-[12%] rounded-full border border-gold/30 p-2">
            <div className="relative h-full w-full overflow-hidden rounded-full border border-ink-line">
              <Image
                src="/site/hero.webp"
                alt="Cliente segurando um iPhone com capinha laranja"
                fill
                priority
                sizes="(min-width: 1024px) 360px, 70vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            </div>
          </div>

          <div className="absolute bottom-[8%] left-0 sm:-left-4 flex items-center gap-3 rounded-2xl border border-gold/30 bg-ink/85 backdrop-blur-md px-4 py-3">
            <PhoneIcon className="h-7 w-7 text-gold-bright" />
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-bone-muted">iPhone a partir de</p>
              <p className="font-mono text-base text-gold-bright">{precoMinimo('iPhone')}</p>
            </div>
          </div>

          <div className="absolute top-[10%] right-0 sm:-right-2 flex items-center gap-3 rounded-2xl border border-ink-line bg-ink/85 backdrop-blur-md px-4 py-3">
            <EarbudsIcon className="h-6 w-6 text-gold-bright" />
            <p className="text-xs text-bone">Capinhas, películas<br /><span className="text-bone-muted">e acessórios</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

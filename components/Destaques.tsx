'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { PhoneIcon, EarbudsIcon, ScreenIcon } from './icons/BrandIcons';

const cards = [
  {
    icon: PhoneIcon,
    titulo: 'Smartphones',
    texto: 'iPhone, Samsung e Xiaomi — novos e seminovos revisados.',
    href: '#catalogo',
    imagem: '/site/destaque-smartphones.webp',
    alt: 'Smartphones de várias marcas lado a lado',
  },
  {
    icon: EarbudsIcon,
    titulo: 'Acessórios',
    texto: 'Capinhas para todos os modelos, películas, fones, smartwatches e carregadores.',
    href: '#catalogo',
    imagem: '/site/destaque-acessorios.webp',
    alt: 'Capinhas de celular coloridas',
  },
  {
    icon: ScreenIcon,
    titulo: 'Assistência técnica',
    texto: 'Diagnóstico, reparo e atualização com garantia por escrito.',
    href: '#assistencia',
    imagem: '/site/destaque-assistencia.webp',
    alt: 'iPhone desmontado na bancada para reparo',
  },
];

export default function Destaques() {
  return (
    <section id="destaques" className="bg-ink py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid sm:grid-cols-3 gap-5">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.titulo}
                href={c.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft transition-all hover:border-gold/40 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={c.imagem}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-soft via-ink-soft/10 to-transparent" />
                  <Icon className="absolute bottom-4 left-6 h-9 w-9 text-gold-bright" />
                </div>
                <div className="flex flex-1 flex-col px-8 pb-8 pt-4">
                  <h3 className="font-display text-xl text-bone">{c.titulo}</h3>
                  <p className="mt-2 flex-1 text-sm text-bone-muted leading-relaxed">{c.texto}</p>
                  <span className="mt-6 inline-flex font-mono text-xs text-gold-dim group-hover:text-gold-bright transition-colors">
                    Explorar →
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

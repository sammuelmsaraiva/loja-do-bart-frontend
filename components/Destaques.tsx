'use client';

import { motion } from 'framer-motion';
import { PhoneIcon, EarbudsIcon, ScreenIcon } from './icons/BrandIcons';

const cards = [
  {
    icon: PhoneIcon,
    titulo: 'Smartphones',
    texto: 'iPhone, Samsung, Xiaomi e Motorola — novos e seminovos revisados.',
    href: '#catalogo',
  },
  {
    icon: EarbudsIcon,
    titulo: 'Acessórios',
    texto: 'Fones, smartwatches, capas e carregadores originais.',
    href: '#catalogo',
  },
  {
    icon: ScreenIcon,
    titulo: 'Assistência técnica',
    texto: 'Diagnóstico, reparo e atualização com garantia por escrito.',
    href: '#assistencia',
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
                className="group relative rounded-2xl border border-ink-line bg-ink-soft p-8 transition-all hover:border-gold/40 hover:-translate-y-1"
              >
                <Icon className="h-9 w-9 text-gold-bright" />
                <h3 className="font-display text-xl text-bone mt-6">{c.titulo}</h3>
                <p className="mt-2 text-sm text-bone-muted leading-relaxed">{c.texto}</p>
                <span className="mt-6 inline-flex font-mono text-xs text-gold-dim group-hover:text-gold-bright transition-colors">
                  Explorar →
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

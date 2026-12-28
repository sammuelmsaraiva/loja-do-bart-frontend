'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import CountUp from './fx/CountUp';

const stats = [
  { numero: '2+', label: 'Anos de experiência' },
  { numero: '300+', label: 'Aparelhos entregues' },
  { numero: '4.8', label: 'Nota média dos clientes' },
];

export default function Sobre() {
  return (
    <section id="sobre" className="bg-ink py-20 lg:py-28 border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[0.85fr_1.15fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto aspect-square w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-full bg-gold/10 blur-2xl" />
          <div className="absolute inset-0 rounded-full border border-gold/30 p-3">
            <div className="h-full w-full rounded-full bg-ink-soft border border-ink-line flex items-center justify-center overflow-hidden">
              <Image src="/logo.png" alt="Loja do Bart" width={220} height={220} className="opacity-90" />
            </div>
          </div>
        </motion.div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">
            Sobre a loja
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-bone mt-2 max-w-xl">
            Feita por quem entende de aparelho, para quem não quer dor de cabeça
          </h2>
          <p className="mt-5 text-bone-muted leading-relaxed max-w-xl">
            A Loja do Bart nasceu em Teresina para resolver um problema simples: encontrar
            smartphones de confiança por um preço justo, acessórios em geral e assistência técnica que explica o que está fazendo. Cada
            aparelho e acessórios que vendemos passa por toda atenção possível, e cada reparo sai com garantia por escrito —
            sem letras pequenas.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-mono text-2xl sm:text-3xl text-gold-bright"><CountUp valor={s.numero} /></p>
                <p className="text-xs text-bone-muted mt-1 leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

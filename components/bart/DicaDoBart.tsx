'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { linkWhatsApp } from '@/lib/config';
import { BartAcenando } from './BartMascote';

// Faixa no meio da página em que o Bart oferece ajuda para achar um modelo.
export default function DicaDoBart() {
  return (
    <section className="relative overflow-hidden border-t border-ink-line bg-ink-soft py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_60%,rgba(217,166,54,0.12),transparent_55%)]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-6 px-6 sm:grid-cols-[auto_1fr] sm:gap-10 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring', stiffness: 70, damping: 12 }}
          className="relative mx-auto w-40 sm:w-52"
        >
          <div className="absolute inset-x-4 bottom-0 top-8 rounded-full bg-gold/15 blur-2xl" />
          <BartAcenando className="relative w-full" maoClassName="bart-aceno" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-2xl border border-gold/25 bg-ink p-6 sm:p-8"
        >
          {/* rabinho do balão de fala */}
          <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 border-l border-t border-gold/25 bg-ink sm:-left-2 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 sm:-rotate-45" />

          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">Dica do Bart</span>
          <h3 className="mt-2 font-display text-2xl text-bone sm:text-3xl">
            Não achou o seu modelo? Eu procuro pra você.
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-bone-muted">
            Me diz qual aparelho, capinha ou película você quer. Eu vejo a disponibilidade e te
            respondo no WhatsApp, sem compromisso.
          </p>
          <a
            href={linkWhatsApp('Olá, Bart! Não achei meu modelo no site, pode me ajudar?')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-gold-bright"
          >
            <MessageCircle className="h-4 w-4" />
            Falar com o Bart
          </a>
        </motion.div>
      </div>
    </section>
  );
}

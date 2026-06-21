'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { depoimentos, notaMedia } from '@/lib/data';

export default function Depoimentos() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  return (
    <section id="avaliacoes" className="bg-ink-soft py-20 lg:py-28 border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">
              Avaliações
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-bone mt-2">
              O que dizem nossos clientes
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Star className="h-5 w-5 fill-gold-bright text-gold-bright" />
              <span className="font-mono text-xl text-bone">{notaMedia.toFixed(1)}</span>
              <span className="text-xs text-bone-muted">/ 5</span>
            </div>
            <div className="hidden sm:flex gap-2">
              <button
                onClick={() => scroll(-1)}
                aria-label="Anterior"
                className="h-9 w-9 rounded-full border border-ink-line flex items-center justify-center text-bone-muted hover:border-gold/40 hover:text-gold-bright"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => scroll(1)}
                aria-label="Próximo"
                className="h-9 w-9 rounded-full border border-ink-line flex items-center justify-center text-bone-muted hover:border-gold/40 hover:text-gold-bright"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {depoimentos.map((d, i) => (
            <motion.div
              key={d.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="snap-start flex-shrink-0 w-[300px] sm:w-[320px] rounded-2xl border border-ink-line bg-ink p-7"
            >
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full border border-gold/40 flex items-center justify-center font-mono text-sm text-gold-bright">
                  {d.iniciais}
                </div>
                <div>
                  <p className="text-sm text-bone">{d.nome}</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        size={11}
                        className={idx < d.nota ? 'fill-gold-bright text-gold-bright' : 'text-ink-line'}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-bone-muted leading-relaxed">{d.texto}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

const FRASE =
  'Cada aparelho é testado, limpo e conferido antes de chegar na sua mão. Você sabe exatamente o que está comprando — e sabe com quem falar depois.';
const DESTAQUES = new Set(['testado,', 'limpo', 'conferido', 'exatamente', 'quem']);

function Palavra({ texto, progresso, faixa }: { texto: string; progresso: MotionValue<number>; faixa: [number, number] }) {
  const opacity = useTransform(progresso, faixa, [0.14, 1]);
  const y = useTransform(progresso, faixa, [6, 0]);
  return (
    <motion.span style={{ opacity, y }} className={`inline-block mr-[0.28em] ${DESTAQUES.has(texto) ? 'text-gold-bright' : ''}`}>
      {texto}
    </motion.span>
  );
}

// Frase grande em que as palavras acendem conforme a rolagem (a seção fica presa na tela).
export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const palavras = FRASE.split(' ');
  const n = palavras.length;

  return (
    <section ref={ref} className="relative h-[200vh] bg-ink" aria-label="Nosso compromisso">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(217,166,54,0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">Nosso compromisso</span>
          <p className="mt-6 font-display text-[1.9rem] font-medium leading-[1.18] tracking-[-0.015em] text-bone sm:text-5xl lg:text-[3.6rem]">
            {palavras.map((p, i) => (
              <Palavra key={i} texto={p} progresso={scrollYProgress} faixa={[(i / n) * 0.85, ((i + 1) / n) * 0.85]} />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

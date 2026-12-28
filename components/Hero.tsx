'use client';

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'framer-motion';
import { ArrowRight, BadgeCheck, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { linkWhatsApp } from '@/lib/config';
import HeroOrbit from './HeroOrbit';
import { BartRosto } from './bart/BartMascote';

const trust = [
  { icon: BadgeCheck, texto: 'Aparelhos originais' },
  { icon: ShieldCheck, texto: 'Garantia por escrito' },
  { icon: Truck, texto: 'Entrega no mesmo dia' },
];

const grupo: Variants = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
const sobe: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduzir = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const giroX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const giroY = useTransform(sx, [-0.5, 0.5], [-9, 9]);

  function mover(e: React.MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--hx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--hy', `${e.clientY - r.top}px`);
    if (!reduzir) {
      mx.set((e.clientX - r.left) / r.width - 0.5);
      my.set((e.clientY - r.top) / r.height - 0.5);
    }
  }

  return (
    <section
      id="topo"
      onMouseMove={mover}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative overflow-hidden bg-ink bg-grain pt-32 pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="absolute inset-0 bg-radial-fade pointer-events-none" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ background: 'radial-gradient(600px circle at var(--hx, 70%) var(--hy, 40%), rgba(217,166,54,0.10), transparent 60%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        <motion.div initial="hidden" animate="show" variants={grupo}>
          <motion.a
            variants={sobe}
            href="#sobre"
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/25 bg-gold/[0.06] py-1 pl-1 pr-4 text-xs text-bone-muted transition-colors hover:border-gold/50"
          >
            <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-ink-raised ring-1 ring-gold/40">
              <BartRosto className="h-6 w-6" />
            </span>
            <span>
              <span className="text-bone">Loja do Bart</span>
              <span className="mx-1.5 text-gold/60">·</span>
              Teresina, PI
            </span>
          </motion.a>

          <h1 className="font-display text-bone mt-7 text-[2.5rem] leading-[1.04] tracking-[-0.02em] sm:text-[3.4rem] lg:text-[clamp(3rem,4.3vw,4.1rem)] font-medium">
            <motion.span variants={sobe} className="inline-block sm:block">
              O smartphone certo,
            </motion.span>{' '}
            <motion.span variants={sobe} className="inline-block sm:block">
              com a garantia
            </motion.span>
            <motion.span
              variants={sobe}
              className="block bg-gradient-to-r from-gold-bright via-gold to-gold-dim bg-clip-text pb-1 text-transparent"
            >
              de quem entende.
            </motion.span>
          </h1>

          <motion.p variants={sobe} className="mt-7 max-w-lg text-base leading-relaxed sm:text-lg text-bone-muted">
            iPhone, Samsung e Xiaomi novos e seminovos, acessórios selecionados e assistência
            técnica especializada, com orçamento claro do início ao fim.
          </motion.p>

          <motion.div variants={sobe} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="#catalogo"
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink shadow-[0_10px_40px_-12px_rgba(217,166,54,0.7)] transition-all hover:bg-gold-bright hover:shadow-[0_14px_50px_-12px_rgba(240,200,104,0.8)]"
            >
              Ver catálogo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={linkWhatsApp('Olá, gostaria de solicitar um orçamento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-sm font-medium text-bone"
            >
              <MessageCircle className="h-4 w-4 text-gold-bright" />
              <span className="relative">
                Solicitar orçamento
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold-bright transition-transform duration-300 group-hover:scale-x-100" />
              </span>
            </a>
          </motion.div>

          <motion.ul
            variants={sobe}
            className="mt-14 grid max-w-lg grid-cols-1 gap-4 border-t border-ink-line pt-7 sm:grid-cols-3 sm:gap-6"
          >
            {trust.map(({ icon: Icon, texto }) => (
              <li key={texto} className="flex items-center gap-3 text-sm text-bone-muted">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.06]">
                  <Icon className="h-4 w-4 text-gold-bright" strokeWidth={1.75} />
                </span>
                <span className="leading-snug">{texto}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          style={{ rotateX: giroX, rotateY: giroY, transformPerspective: 1000 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-full bg-gold/10 blur-3xl" />

          <div className="absolute inset-0 rounded-full border border-gold/25 [animation:spin_38s_linear_infinite]">
            {Array.from({ length: 36 }).map((_, i) => (
              <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 10}deg)` }}>
                <span className="absolute left-1/2 top-0 h-2 w-px -translate-x-1/2 bg-gold/40" />
              </span>
            ))}
          </div>

          <div className="absolute inset-[10%] rounded-full border border-ink-line bg-ink-soft/60" />

          <div className="absolute inset-[22%] rounded-full border border-gold/30" />

          <HeroOrbit />

        </motion.div>
      </div>
    </section>
  );
}

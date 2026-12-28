'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { linkWhatsApp } from '@/lib/config';
import { BartNaCorda } from './BartMascote';

// O Bart desce pela lateral da tela numa corda conforme a página rola,
// e balança de acordo com a velocidade da rolagem. Clicar nele abre o WhatsApp.
export default function BartDescendo() {
  const reduzir = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progresso = useSpring(scrollYProgress, { stiffness: 70, damping: 20, mass: 0.5 });
  const velocidade = useVelocity(scrollY);
  const inclinacao = useTransform(velocidade, [-3000, 0, 3000], [9, 0, -9], { clamp: true });
  const balanco = useSpring(inclinacao, { stiffness: 90, damping: 7 });

  // Vai de logo abaixo do cabeçalho até acima do botão do WhatsApp.
  const topo = useTransform(
    progresso,
    (v) => `calc(${v.toFixed(4)} * (100vh - var(--bart-h) - 10rem) + 5.75rem)`
  );

  return (
    <div
      className="pointer-events-none fixed inset-y-0 right-1 z-40 w-[var(--bart-w)] [--bart-h:calc(var(--bart-w)*1.75)] [--bart-w:2.75rem] sm:right-2 md:[--bart-w:3.5rem] 2xl:right-6 2xl:[--bart-w:4.5rem]"
    >
      {/* corda presa no topo da tela */}
      <motion.div
        className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full"
        style={{
          height: topo,
          background:
            'repeating-linear-gradient(180deg, #9C7745 0 4px, #D8B47A 4px 7px)',
        }}
      />

      <motion.a
        href={linkWhatsApp('Olá, Bart! Vim pelo site e queria uma ajuda.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com o Bart no WhatsApp"
        className="group pointer-events-auto absolute left-0 block w-full origin-top"
        style={{ top: topo, rotate: reduzir ? 0 : balanco }}
        initial={reduzir ? false : { y: '-120vh' }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 60, damping: 11, delay: 0.9 }}
      >
        <BartNaCorda className="w-full drop-shadow-[0_6px_14px_rgba(0,0,0,0.55)]" />
        <span className="pointer-events-none absolute right-full top-1/3 mr-2 hidden whitespace-nowrap rounded-full border border-gold/40 bg-ink px-3 py-1.5 text-xs text-bone opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block">
          Precisa de ajuda? Fala comigo!
        </span>
      </motion.a>
    </div>
  );
}

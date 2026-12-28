'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

// Barra dourada fina no topo que mostra quanto da página já foi lida.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold-dim via-gold to-gold-bright"
      style={{ scaleX }}
    />
  );
}

'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

// Card com brilho que segue o mouse e uma leve inclinação 3D.
export default function Spotlight({
  children,
  className = '',
  inclinar = true,
}: {
  children: ReactNode;
  className?: string;
  inclinar?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzir = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

  function mover(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    if (inclinar && !reduzir) {
      ry.set(((x / r.width) - 0.5) * 8);
      rx.set(-((y / r.height) - 0.5) * 8);
    }
  }
  function sair() {
    rx.set(0);
    ry.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={mover}
      onMouseLeave={sair}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={`group/spot relative ${className}`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(240,200,104,0.14), transparent 45%)',
        }}
      />
    </motion.div>
  );
}

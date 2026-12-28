'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// Conta de 0 até o número quando aparece na tela. Aceita "300+", "4.8", "2+".
export default function CountUp({ valor, className }: { valor: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: '-40px' });
  const reduzir = useReducedMotion();
  const m = valor.match(/^([\d.,]+)(.*)$/);
  const alvo = m ? parseFloat(m[1].replace(',', '.')) : 0;
  const casas = m && m[1].includes('.') ? m[1].split('.')[1].length : 0;
  const sufixo = m ? m[2] : '';
  const [texto, setTexto] = useState(m ? (0).toFixed(casas) + sufixo : valor);

  useEffect(() => {
    if (!m || !visivel) return;
    if (reduzir) {
      setTexto(valor);
      return;
    }
    const c = animate(0, alvo, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setTexto(v.toFixed(casas) + sufixo),
    });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visivel]);

  return (
    <span ref={ref} className={className}>
      {texto}
    </span>
  );
}

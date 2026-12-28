'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { produtos, categorias, type Categoria } from '@/lib/data';

const FOTO: Record<Categoria, string> = {
  iPhone: '/produtos/iphone-17-pro-max.webp',
  Samsung: '/produtos/galaxy-s25-ultra.webp',
  Xiaomi: '/produtos/redmi-note-13-pro.webp',
  iPad: '/produtos/ipad-11.webp',
  Smartwatch: '/produtos/apple-watch-series.webp',
  Capinhas: '/site/vitrine-capinhas.webp',
  Acessórios: '/produtos/airpods-pro-premium.webp',
};

const FRASE: Record<Categoria, string> = {
  iPhone: 'Do 13 ao 17 Pro Max, novos e seminovos revisados.',
  Samsung: 'Linha Galaxy S e A para todo tipo de uso.',
  Xiaomi: 'Muito aparelho pelo preço, com garantia.',
  iPad: 'Para estudar, trabalhar e desenhar.',
  Smartwatch: 'Apple Watch para treino e dia a dia.',
  Capinhas: 'Silicone, MagSafe, couro, anti-impacto e mais.',
  Acessórios: 'Fones, carregadores, películas e suportes.',
};

const brl = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: v % 1 ? 2 : 0 });

const itens = categorias.map((c) => {
  const lista = produtos.filter((p) => p.categoria === c);
  return { categoria: c, total: lista.length, aPartir: Math.min(...lista.map((p) => p.preco)) };
});

function abrirCategoria(c: Categoria) {
  window.dispatchEvent(new CustomEvent('filtrar-categoria', { detail: c }));
  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
}

function Painel({ item, i }: { item: (typeof itens)[number]; i: number }) {
  return (
    <button
      type="button"
      onClick={() => abrirCategoria(item.categoria)}
      className="group relative h-[58vh] min-h-[380px] max-h-[620px] w-[78vw] shrink-0 snap-center overflow-hidden rounded-3xl border border-ink-line bg-ink-soft text-left transition-colors hover:border-gold/40 sm:w-[52vw] lg:w-[34vw]"
    >
      <Image
        src={FOTO[item.categoria]}
        alt={item.categoria}
        fill
        sizes="(min-width: 1024px) 34vw, (min-width: 640px) 52vw, 78vw"
        className="object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <span className="absolute left-6 top-6 font-mono text-xs text-bone/70">
        {String(i + 1).padStart(2, '0')} / {String(itens.length).padStart(2, '0')}
      </span>
      <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 bg-ink/40 text-bone backdrop-blur transition-all group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
        <ArrowUpRight className="h-4 w-4" />
      </span>
      <div className="absolute inset-x-6 bottom-6">
        <h3 className="font-display text-4xl font-medium tracking-tight text-bone sm:text-5xl">{item.categoria}</h3>
        <p className="mt-2 max-w-xs text-sm text-bone-muted">{FRASE[item.categoria]}</p>
        <p className="mt-4 text-sm text-bone">
          a partir de <span className="font-medium text-gold-bright">{brl(item.aPartir)}</span>
          <span className="mx-2 text-bone/30">·</span>
          <span className="text-bone-muted">
            {item.total} {item.total === 1 ? 'opção' : 'opções'}
          </span>
        </p>
      </div>
    </button>
  );
}

const Titulo = () => (
  <div className="mx-auto mb-10 max-w-7xl px-6 lg:px-10">
    <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">Escolha por categoria</span>
    <h2 className="mt-2 max-w-2xl font-display text-3xl text-bone sm:text-5xl">
      Tudo o que o seu celular precisa, num lugar só.
    </h2>
  </div>
);

// Em telas médias e grandes a seção fica presa e os painéis correm para o lado com a rolagem.
// No celular vira um carrossel de arrastar.
export default function VitrineCategorias() {
  const reduzir = useReducedMotion();
  const [preso, setPreso] = useState(false);
  const secao = useRef<HTMLElement>(null);
  const trilho = useRef<HTMLDivElement>(null);
  const [distancia, setDistancia] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const atualizar = () => setPreso(mq.matches && !reduzir);
    atualizar();
    mq.addEventListener('change', atualizar);
    return () => mq.removeEventListener('change', atualizar);
  }, [reduzir]);

  useLayoutEffect(() => {
    if (!preso || !trilho.current) return;
    const medir = () => {
      const el = trilho.current!;
      setDistancia(Math.max(0, el.scrollWidth - window.innerWidth));
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(trilho.current);
    window.addEventListener('resize', medir);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', medir);
    };
  }, [preso]);

  const { scrollYProgress } = useScroll({ target: secao, offset: ['start start', 'end end'] });
  const suave = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const x = useTransform(suave, (v) => -v * distancia);
  const barra = useTransform(suave, [0, 1], ['0%', '100%']);

  if (!preso) {
    return (
      <section id="categorias" className="border-t border-ink-line bg-ink py-20">
        <Titulo />
        <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {itens.map((it, i) => (
            <Painel key={it.categoria} item={it} i={i} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      id="categorias"
      ref={secao}
      className="relative border-t border-ink-line bg-ink"
      style={{ height: `calc(100vh + ${distancia}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <Titulo />
        <motion.div ref={trilho} style={{ x }} className="flex w-max gap-6 pl-6 pr-[10vw] lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
          {itens.map((it, i) => (
            <Painel key={it.categoria} item={it} i={i} />
          ))}
        </motion.div>
        <div className="mx-auto mt-10 h-px w-full max-w-7xl px-6 lg:px-10">
          <div className="h-px w-full bg-ink-line">
            <motion.div className="h-px bg-gold" style={{ width: barra }} />
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { produtos } from '@/lib/data';
import { linkWhatsApp } from '@/lib/config';

const capinhas = produtos.filter((p) => p.categoria === 'Capinhas' && p.imagem).slice(0, 4);
const menorPreco = Math.min(...produtos.filter((p) => p.categoria === 'Capinhas').map((p) => p.preco));

// Avisa o catálogo para mostrar só as capinhas e rola até ele.
function verCapinhas() {
  window.dispatchEvent(new CustomEvent('filtrar-categoria', { detail: 'Capinhas' }));
  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
}

export default function VitrineCapinhas() {
  if (capinhas.length === 0) return null;

  return (
    <section id="capinhas" className="bg-ink py-20 lg:py-28 border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ink-line"
        >
          <Image
            src="/site/vitrine-capinhas.webp"
            alt="Parede com dezenas de capinhas de celular estampadas"
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          <p className="absolute bottom-5 left-6 font-mono text-xs uppercase tracking-widest2 text-gold-bright">
            Capinhas a partir de{' '}
            {menorPreco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })}
          </p>
        </motion.div>

        <div>
          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">Capinhas</span>
          <h2 className="font-display text-3xl sm:text-4xl text-bone mt-2 max-w-lg">
            Proteção com estilo para o seu celular
          </h2>
          <p className="mt-5 text-bone-muted leading-relaxed max-w-lg">
            Silicone aveludado, transparente anti-impacto, MagSafe, couro e estampadas — para iPhone,
            Samsung, Xiaomi e outros modelos. Não achou a sua? Mande o modelo do aparelho que a gente
            confere o estoque.
          </p>

          <div className="mt-8 grid grid-cols-4 gap-3 max-w-md">
            {capinhas.map((c) => (
              <div key={c.id} className="relative aspect-square overflow-hidden rounded-xl border border-ink-line">
                <Image src={c.imagem!} alt={c.nome} fill sizes="110px" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={verCapinhas}
              className="inline-flex items-center rounded-full bg-gold text-ink px-7 py-3.5 text-sm font-medium hover:bg-gold-bright transition-colors"
            >
              Ver capinhas
            </button>
            <a
              href={linkWhatsApp('Olá, quero uma capinha. O modelo do meu celular é: ')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-ink-line px-7 py-3.5 text-sm font-medium text-bone hover:border-gold/50 hover:text-gold-bright transition-colors"
            >
              Consultar meu modelo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

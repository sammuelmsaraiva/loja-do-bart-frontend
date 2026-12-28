'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { produtos, categorias, marcas, parcelamento, type Categoria } from '@/lib/data';
import { categoriaIcon } from './icons/BrandIcons';
import { linkWhatsApp } from '@/lib/config';

const FAIXAS = [
  { label: 'Todos os preços', min: 0, max: Infinity },
  { label: 'Até R$ 200', min: 0, max: 200 },
  { label: 'R$ 200 – R$ 2.000', min: 200, max: 2000 },
  { label: 'R$ 2.000 – R$ 5.000', min: 2000, max: 5000 },
  { label: 'Acima de R$ 5.000', min: 5000, max: Infinity },
];

function formatBRL(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function Catalogo() {
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState<Categoria | 'Todas'>('Todas');
  const [marca, setMarca] = useState<string>('Todas');
  const [faixa, setFaixa] = useState(0);

  // Outras seções (ex: vitrine de capinhas) podem pedir para abrir o catálogo já filtrado.
  useEffect(() => {
    const onFiltrar = (e: Event) => {
      const cat = (e as CustomEvent<Categoria>).detail;
      if (!categorias.includes(cat)) return;
      setBusca('');
      setMarca('Todas');
      setFaixa(0);
      setCategoria(cat);
    };
    window.addEventListener('filtrar-categoria', onFiltrar);
    return () => window.removeEventListener('filtrar-categoria', onFiltrar);
  }, []);

  const filtrados = useMemo(() => {
    const f = FAIXAS[faixa];
    return produtos.filter((p) => {
      const termo = busca.toLowerCase().trim();
      const matchBusca = `${p.nome} ${p.categoria} ${p.marca}`.toLowerCase().includes(termo);
      const matchCategoria = categoria === 'Todas' || p.categoria === categoria;
      const matchMarca = marca === 'Todas' || p.marca === marca;
      const matchFaixa = p.preco >= f.min && p.preco <= f.max;
      return matchBusca && matchCategoria && matchMarca && matchFaixa;
    });
  }, [busca, categoria, marca, faixa]);

  const limparFiltros = () => {
    setBusca('');
    setCategoria('Todas');
    setMarca('Todas');
    setFaixa(0);
  };

  const filtrosAtivos = categoria !== 'Todas' || marca !== 'Todas' || faixa !== 0 || busca !== '';

  return (
    <section id="catalogo" className="bg-ink py-20 lg:py-28 border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-2 mb-10">
          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">
            Catálogo
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-bone">
            Encontre o aparelho certo para você
          </h2>
        </div>

        <div className="flex flex-col gap-4 mb-10">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-bone-muted" />
            <input
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar (ex: iPhone 15, Galaxy, capinha...)"
              className="w-full rounded-full bg-ink-soft border border-ink-line pl-11 pr-4 py-3 text-sm text-bone placeholder:text-bone-muted/70 focus:border-gold/50"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setCategoria('Todas')}
              className={`rounded-full px-4 py-2 text-xs font-mono transition-colors ${
                categoria === 'Todas'
                  ? 'bg-gold text-ink'
                  : 'bg-ink-soft text-bone-muted border border-ink-line hover:border-gold/40'
              }`}
            >
              Todas categorias
            </button>
            {categorias.map((c) => (
              <button
                key={c}
                onClick={() => setCategoria(c)}
                className={`rounded-full px-4 py-2 text-xs font-mono transition-colors ${
                  categoria === c
                    ? 'bg-gold text-ink'
                    : 'bg-ink-soft text-bone-muted border border-ink-line hover:border-gold/40'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={marca}
              onChange={(e) => setMarca(e.target.value)}
              className="rounded-full bg-ink-soft border border-ink-line px-4 py-2 text-xs font-mono text-bone-muted focus:border-gold/50"
            >
              <option value="Todas">Todas as marcas</option>
              {marcas.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>

            <select
              value={faixa}
              onChange={(e) => setFaixa(Number(e.target.value))}
              className="rounded-full bg-ink-soft border border-ink-line px-4 py-2 text-xs font-mono text-bone-muted focus:border-gold/50"
            >
              {FAIXAS.map((f, i) => (
                <option key={f.label} value={i}>
                  {f.label}
                </option>
              ))}
            </select>

            {filtrosAtivos && (
              <button
                onClick={limparFiltros}
                className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-mono text-gold-dim hover:text-gold-bright"
              >
                <X size={13} /> Limpar filtros
              </button>
            )}
          </div>
        </div>

        <p className="font-mono text-xs text-bone-muted mb-6">
          {filtrados.length} {filtrados.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
          <span className="text-bone-muted/60"> · Imagens ilustrativas. Preços sujeitos a alteração.</span>
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtrados.map((p) => {
              const Icon = categoriaIcon(p.icon);
              return (
                <motion.div
                  key={p.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft hover:border-gold/40 transition-colors"
                >
                  <div className="relative aspect-[5/4] w-full overflow-hidden bg-ink border-b border-ink-line">
                    {p.imagem ? (
                      <Image
                        src={p.imagem}
                        alt={p.nome}
                        fill
                        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-gold-bright">
                        <Icon className="h-16 w-16" />
                      </div>
                    )}
                    <span className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider text-gold-bright bg-ink/80 backdrop-blur-sm border border-gold/30 rounded-full px-2.5 py-1">
                      {p.estado}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-lg text-bone">{p.nome}</h3>
                  <p className="text-xs text-bone-muted mt-1">{p.marca} · {p.categoria}</p>
                  <p className="text-sm text-bone-muted mt-3 leading-relaxed flex-1">{p.descricao}</p>

                  <ul className="mt-4 space-y-1">
                    {p.specs.map((s) => (
                      <li key={s} className="font-mono text-[11px] text-bone-muted/80">
                        · {s}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-5 border-t border-ink-line">
                    {p.precoConsulta && (
                      <p className="font-mono text-[11px] uppercase tracking-wider text-bone-muted">
                        {p.precoConsulta}
                      </p>
                    )}
                    <p className="font-mono text-xl text-gold-bright">{formatBRL(p.preco)}</p>
                    {parcelamento(p) && (
                      <p className="font-mono text-[11px] text-bone-muted">{parcelamento(p)}</p>
                    )}
                    <a
                      href={linkWhatsApp(`Olá, tenho interesse neste produto: ${p.nome}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center rounded-full bg-gold/10 border border-gold/30 text-gold-bright py-2.5 text-sm hover:bg-gold hover:text-ink transition-colors"
                    >
                      Falar no WhatsApp
                    </a>
                  </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtrados.length === 0 && (
          <div className="text-center py-16">
            <p className="text-bone-muted">Nenhum aparelho encontrado com esses filtros.</p>
            <button onClick={limparFiltros} className="mt-3 font-mono text-xs text-gold-bright underline">
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

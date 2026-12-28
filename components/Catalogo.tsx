'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, Info, MessageCircle, Search, X } from 'lucide-react';
import { produtos, categorias, marcas, type Categoria, type Produto } from '@/lib/data';
import { categoriaIcon } from './icons/BrandIcons';
import { linkWhatsApp } from '@/lib/config';

const FAIXAS = [
  { label: 'Todos os preços', min: 0, max: Infinity },
  { label: 'Até R$ 200', min: 0, max: 200 },
  { label: 'R$ 200 a R$ 2.000', min: 200, max: 2000 },
  { label: 'R$ 2.000 a R$ 5.000', min: 2000, max: 5000 },
  { label: 'Acima de R$ 5.000', min: 5000, max: Infinity },
];

// Exemplos mostrados na seleção inicial (troque os ids para mudar a vitrine).
const SELECAO: { categoria: Categoria; ids: string[] }[] = [
  { categoria: 'iPhone', ids: ['iphone-17-pro-max', 'iphone-16', 'iphone-13'] },
  { categoria: 'Samsung', ids: ['galaxy-s25-ultra', 'galaxy-a55', 'galaxy-a16'] },
  { categoria: 'Xiaomi', ids: ['redmi-note-13-pro', 'redmi-note-13'] },
  { categoria: 'iPad', ids: ['ipad-11', 'ipad-10', 'ipad-9'] },
  { categoria: 'Capinhas', ids: ['capa-magsafe', 'capa-couro', 'capa-estampada'] },
  { categoria: 'Acessórios', ids: ['airpods-pro-premium', 'kit-fonte-cabo', 'pelicula-3d'] },
];

type Aba = 'Selecao' | 'Todas' | Categoria;

const totalPorCategoria = (c: Categoria) => produtos.filter((p) => p.categoria === c).length;

function formatBRL(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function irParaCatalogo() {
  document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
}

function CardProduto({ p }: { p: Produto }) {
  const Icon = categoriaIcon(p.icon);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft transition-colors hover:border-gold/40"
    >
      <div className="relative aspect-[5/4] w-full overflow-hidden border-b border-ink-line bg-ink">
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
        <span className="absolute right-3 top-3 rounded-full border border-gold/30 bg-ink/80 px-2.5 py-1 text-[11px] font-medium text-gold-bright backdrop-blur-sm">
          {p.estado}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-bone-muted/80">
          {p.marca === 'Diversas' ? p.categoria : `${p.marca} · ${p.categoria}`}
        </p>
        <h3 className="mt-1.5 font-display text-lg text-bone">{p.nome}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-bone-muted">{p.descricao}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.specs.map((s) => (
            <li key={s} className="rounded-full border border-ink-line px-2.5 py-1 text-[11px] text-bone-muted">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between gap-4 border-t border-ink-line pt-5">
          <div>
            {p.precoConsulta && (
              <p className="text-[11px] uppercase tracking-[0.14em] text-bone-muted">{p.precoConsulta}</p>
            )}
            <p className="font-display text-2xl font-medium tabular-nums text-gold-bright">{formatBRL(p.preco)}</p>
          </div>
        </div>
        <a
          href={linkWhatsApp(`Olá, tenho interesse neste produto: ${p.nome}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center rounded-full border border-gold/30 bg-gold/10 py-2.5 text-sm font-medium text-gold-bright transition-colors hover:bg-gold hover:text-ink"
        >
          Falar no WhatsApp
        </a>
      </div>
    </motion.div>
  );
}

function Seletor({
  value,
  onChange,
  children,
  rotulo,
}: {
  value: string | number;
  onChange: (v: string) => void;
  children: React.ReactNode;
  rotulo: string;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{rotulo}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-2xl border border-ink-line bg-ink py-3 pl-4 pr-10 text-sm text-bone transition-colors hover:border-gold/30 focus:border-gold/50 lg:w-52"
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-bone-muted" />
    </label>
  );
}

export default function Catalogo() {
  const [busca, setBusca] = useState('');
  const [aba, setAba] = useState<Aba>('Selecao');
  const [marca, setMarca] = useState<string>('Todas');
  const [faixa, setFaixa] = useState(0);

  // Outras seções (vitrines) podem pedir para abrir o catálogo já filtrado.
  useEffect(() => {
    const onFiltrar = (e: Event) => {
      const cat = (e as CustomEvent<Categoria>).detail;
      if (!categorias.includes(cat)) return;
      setBusca('');
      setMarca('Todas');
      setFaixa(0);
      setAba(cat);
    };
    window.addEventListener('filtrar-categoria', onFiltrar);
    return () => window.removeEventListener('filtrar-categoria', onFiltrar);
  }, []);

  // A seleção só aparece sem busca nem filtros; qualquer filtro mostra a lista completa.
  const modoSelecao = aba === 'Selecao' && busca.trim() === '' && marca === 'Todas' && faixa === 0;

  const filtrados = useMemo(() => {
    const f = FAIXAS[faixa];
    const termo = busca.toLowerCase().trim();
    return produtos.filter((p) => {
      const matchBusca = `${p.nome} ${p.categoria} ${p.marca}`.toLowerCase().includes(termo);
      const matchCategoria = aba === 'Selecao' || aba === 'Todas' || p.categoria === aba;
      const matchMarca = marca === 'Todas' || p.marca === marca;
      const matchFaixa = p.preco >= f.min && p.preco <= f.max;
      return matchBusca && matchCategoria && matchMarca && matchFaixa;
    });
  }, [busca, aba, marca, faixa]);

  const voltarParaSelecao = () => {
    setBusca('');
    setAba('Selecao');
    setMarca('Todas');
    setFaixa(0);
  };

  const verCategoria = (c: Aba) => {
    setAba(c);
    irParaCatalogo();
  };

  const abas: { id: Aba; label: string; total?: number }[] = [
    { id: 'Selecao', label: 'Seleção' },
    { id: 'Todas', label: 'Todos', total: produtos.length },
    ...categorias.map((c) => ({ id: c as Aba, label: c, total: totalPorCategoria(c) })),
  ];

  return (
    <section id="catalogo" className="scroll-mt-20 border-t border-ink-line bg-ink py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">Catálogo</span>
            <h2 className="mt-2 font-display text-3xl text-bone sm:text-5xl">Encontre o aparelho certo para você</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-bone-muted">
            Uma seleção do que temos na loja. Quer ver mais? Abra a linha que te interessa e veja todos os modelos.
          </p>
        </div>

        {/* Painel de busca e filtros */}
        <div className="mb-10 rounded-3xl border border-ink-line bg-ink-soft/70 p-3 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-bone-muted" />
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar por modelo, marca ou acessório"
                aria-label="Buscar produtos"
                className="w-full rounded-2xl border border-ink-line bg-ink py-3 pl-11 pr-10 text-sm text-bone placeholder:text-bone-muted/70 transition-colors hover:border-gold/30 focus:border-gold/50"
              />
              {busca && (
                <button
                  onClick={() => setBusca('')}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-bone-muted hover:text-bone"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3 lg:flex">
              <Seletor rotulo="Marca" value={marca} onChange={setMarca}>
                <option value="Todas">Todas as marcas</option>
                {marcas.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </Seletor>
              <Seletor rotulo="Faixa de preço" value={faixa} onChange={(v) => setFaixa(Number(v))}>
                {FAIXAS.map((f, i) => (
                  <option key={f.label} value={i}>
                    {f.label}
                  </option>
                ))}
              </Seletor>
            </div>
          </div>

          <div className="mt-3 flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {abas.map((a) => {
              const ativa = aba === a.id;
              return (
                <button
                  key={a.id}
                  onClick={() => setAba(a.id)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    ativa ? 'text-ink' : 'text-bone-muted hover:text-bone'
                  }`}
                >
                  {ativa && (
                    <motion.span
                      layoutId="aba-catalogo"
                      className="absolute inset-0 rounded-full bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {a.label}
                    {a.total !== undefined && (
                      <span className={`text-xs tabular-nums ${ativa ? 'text-ink/60' : 'text-bone-muted/60'}`}>{a.total}</span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Aviso: o catálogo online não tem tudo o que há na loja */}
        <div className="mb-12 flex flex-col gap-4 rounded-2xl border border-gold/25 bg-gold/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex gap-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10">
              <Info className="h-4 w-4 text-gold-bright" />
            </span>
            <div>
              <p className="font-medium text-bone">Nem todos os produtos da loja estão no catálogo online.</p>
              <p className="mt-1 text-sm leading-relaxed text-bone-muted">
                Não encontrou o que procura? Fale com a gente que verificamos a disponibilidade para você.
              </p>
            </div>
          </div>
          <a
            href={linkWhatsApp('Olá! Não encontrei no site o que procuro. Vocês têm...')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-gold-bright"
          >
            <MessageCircle className="h-4 w-4" />
            Perguntar no WhatsApp
          </a>
        </div>

        {modoSelecao ? (
          <div className="space-y-16">
            {SELECAO.map(({ categoria, ids }) => {
              const itens = ids.map((id) => produtos.find((p) => p.id === id)).filter(Boolean) as Produto[];
              if (itens.length === 0) return null;
              const total = totalPorCategoria(categoria);
              return (
                <div key={categoria}>
                  <div className="mb-6 flex items-end justify-between gap-4 border-b border-ink-line pb-4">
                    <div>
                      <h3 className="font-display text-2xl text-bone sm:text-3xl">{categoria}</h3>
                      <p className="mt-1 text-sm text-bone-muted">
                        {total} {total === 1 ? 'opção' : 'opções'} na loja
                      </p>
                    </div>
                    <button
                      onClick={() => verCategoria(categoria)}
                      className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-sm font-medium text-gold-bright transition-colors hover:bg-gold hover:text-ink"
                    >
                      Ver todos
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {itens.map((p) => (
                      <CardProduto key={p.id} p={p} />
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="flex flex-col items-center gap-3 pt-2 text-center">
              <button
                onClick={() => verCategoria('Todas')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink shadow-[0_10px_40px_-12px_rgba(217,166,54,0.7)] transition-colors hover:bg-gold-bright"
              >
                Ver catálogo completo ({produtos.length} produtos)
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <p className="text-xs text-bone-muted/70">Imagens ilustrativas. Preços sujeitos a alteração.</p>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-bone-muted">
                <span className="font-medium text-bone">{filtrados.length}</span>{' '}
                {filtrados.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
                <span className="text-bone-muted/60"> · Imagens ilustrativas. Preços sujeitos a alteração.</span>
              </p>
              <button
                onClick={voltarParaSelecao}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-bright hover:text-gold"
              >
                <ArrowLeft className="h-4 w-4" /> Voltar para a seleção
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtrados.map((p) => (
                  <CardProduto key={p.id} p={p} />
                ))}
              </AnimatePresence>
            </div>

            {filtrados.length === 0 && (
              <div className="py-16 text-center">
                <p className="text-bone-muted">Nenhum produto encontrado no catálogo online.</p>
                <p className="mt-1 text-sm text-bone-muted/80">
                  Pode ser que a gente tenha na loja. Pergunte pelo WhatsApp que verificamos para você.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={linkWhatsApp(`Olá! Procurei "${busca || 'um produto'}" no site e não encontrei. Vocês têm?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-medium text-ink hover:bg-gold-bright"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Perguntar no WhatsApp
                  </a>
                  <button onClick={voltarParaSelecao} className="text-sm font-medium text-gold-bright underline">
                    Limpar filtros
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

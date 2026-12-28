/* eslint-disable @next/next/no-img-element */
// Faixa larga com as marcas e linhas da loja correndo sem parar (pausa ao passar o mouse).
// Logos das marcas que a loja revende, usados só para identificar os produtos.

const FONTE_APPLE = '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif';

// Desenha um SVG monocromático na cor do texto (máscara), para combinar com o site.
function Mascara({ src, className }: { src: string; className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block bg-current ${className}`}
      style={{ WebkitMask: `url(${src}) center / contain no-repeat`, mask: `url(${src}) center / contain no-repeat` }}
    />
  );
}

function AppleLinha({ nome, caixaAlta = false }: { nome: string; caixaAlta?: boolean }) {
  return (
    <span className="flex items-center gap-2 text-bone sm:gap-3" aria-label={nome === 'WATCH' ? 'Apple Watch' : nome}>
      <Mascara src="/marcas/apple.svg" className="h-8 w-[1.6rem] -translate-y-[3px] sm:h-11 sm:w-9" />
      <span
        className={`text-[2rem] leading-none sm:text-[2.9rem] ${caixaAlta ? 'font-medium tracking-[0.04em]' : 'font-semibold tracking-[-0.02em]'}`}
        style={{ fontFamily: FONTE_APPLE }}
      >
        {nome}
      </span>
    </span>
  );
}

const marcas = [
  <AppleLinha key="iphone" nome="iPhone" />,
  <span key="samsung" aria-label="Samsung" className="flex items-center text-bone">
    <Mascara src="/marcas/samsung.svg" className="h-6 w-[9.8rem] sm:h-9 sm:w-[14.7rem]" />
  </span>,
  <span key="xiaomi" aria-label="Xiaomi" className="flex items-center">
    <img src="/marcas/xiaomi.svg" alt="" className="h-8 w-auto sm:h-11" />
  </span>,
  <AppleLinha key="ipad" nome="iPad" />,
  <AppleLinha key="watch" nome="WATCH" caixaAlta />,
  <span key="capinhas" className="font-display text-3xl font-medium tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(240,200,104,0.6)] sm:text-5xl">
    Capinhas
  </span>,
  <span key="peliculas" className="font-display text-3xl font-medium tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(240,200,104,0.6)] sm:text-5xl">
    Películas
  </span>,
  <span key="assistencia" className="font-display text-3xl font-medium tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(240,200,104,0.6)] sm:text-5xl">
    Assistência técnica
  </span>,
];

export default function FaixaMarcas() {
  return (
    <div className="relative overflow-hidden border-y border-ink-line bg-ink py-7 sm:py-9" aria-label="Marcas e linhas de produtos">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32" />
      <div className="flex w-max animate-marquee items-center whitespace-nowrap hover:[animation-play-state:paused] [animation-duration:40s]">
        {[0, 1].map((copia) => (
          <div key={copia} className="flex items-center" aria-hidden={copia === 1}>
            {marcas.map((m, i) => (
              <span key={i} className="flex items-center">
                <span className="opacity-90 transition-opacity hover:opacity-100">{m}</span>
                <span className="mx-7 text-lg text-gold sm:mx-12 sm:text-2xl">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

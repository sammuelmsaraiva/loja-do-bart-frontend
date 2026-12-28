import type { Metadata } from 'next';
import Link from 'next/link';
import { creditos } from '@/lib/creditos';

export const metadata: Metadata = {
  title: 'Créditos das imagens',
  robots: { index: false, follow: true },
};

export default function Creditos() {
  return (
    <main className="min-h-screen bg-ink py-24">
      <div className="mx-auto max-w-4xl px-6">
        <Link href="/" className="font-mono text-xs text-gold-dim hover:text-gold-bright">
          ← Voltar para a loja
        </Link>
        <h1 className="font-display text-3xl text-bone mt-6">Créditos das imagens</h1>
        <p className="mt-3 text-sm text-bone-muted max-w-2xl">
          As fotos usadas no site são ilustrativas e vêm de bancos de imagem gratuitos. Abaixo estão a
          origem, o autor e a licença de cada uma.
        </p>

        <ul className="mt-10 divide-y divide-ink-line border-y border-ink-line">
          {creditos.map((c) => (
            <li key={c.arquivo} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3 text-xs">
              <span className="font-mono text-bone">{c.arquivo.replace(/^\/(produtos|site)\//, '').replace('.webp', '')}</span>
              <span className="text-bone-muted">
                {c.autor ? `${c.autor} · ` : ''}
                <a href={c.pagina} target="_blank" rel="noopener noreferrer" className="underline hover:text-gold-bright">
                  {c.fonte}
                </a>{' '}
                · {c.licenca}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

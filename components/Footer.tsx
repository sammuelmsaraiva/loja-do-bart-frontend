import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/lib/config';

const marqueeItems = [
  'APARELHOS ORIGINAIS',
  'GARANTIA POR ESCRITO',
  'ASSISTÊNCIA ESPECIALIZADA',
  'TROCA SEGURA',
  'ENTREGA RÁPIDA',
];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-ink-line">
      <div className="overflow-hidden border-b border-ink-line py-4">
        <div className="flex animate-marquee whitespace-nowrap font-mono text-xs text-gold-dim">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="mx-6">
              {item} <span className="text-ink-line">·</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 grid sm:grid-cols-[auto_1fr] gap-8 items-start">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" alt="Loja do Bart" width={36} height={36} className="rounded-full" />
          <span className="font-display text-sm text-bone uppercase tracking-widest2">
            Loja do Bart
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:justify-end gap-6 sm:gap-10 text-xs text-bone-muted">
          <span>{siteConfig.enderecoTexto}</span>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-gold-bright">
            {siteConfig.email}
          </a>
          <Link href="/creditos" className="hover:text-gold-bright">
            Créditos das imagens
          </Link>
          <span>© {new Date().getFullYear()} Loja do Bart. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}

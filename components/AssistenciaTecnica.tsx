'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { servicos } from '@/lib/data';
import { servicoIcon } from './icons/BrandIcons';
import BeforeAfterSlider from './BeforeAfterSlider';
import PhoneIllustration from './PhoneIllustration';
import { linkWhatsApp } from '@/lib/config';

const etapas = [
  { titulo: 'Diagnóstico', texto: 'Avaliamos o aparelho em 20 pontos, sem custo.' },
  { titulo: 'Orçamento', texto: 'Você recebe o valor exato antes de autorizar qualquer reparo.' },
  { titulo: 'Reparo', texto: 'Execução com peças de qualidade e técnicos especializados.' },
  { titulo: 'Entrega', texto: 'Aparelho testado, higienizado e com garantia por escrito.' },
];

export default function AssistenciaTecnica() {
  return (
    <section id="assistencia" className="bg-ink-soft py-20 lg:py-28 border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">
          Assistência técnica
        </span>
        <h2 className="font-display text-3xl sm:text-4xl text-bone mt-2 max-w-lg">
          Reparo especializado, com garantia em cada serviço
        </h2>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          {servicos.map((s, i) => {
            const Icon = servicoIcon(s.icon);
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="flex gap-5 rounded-2xl border border-ink-line bg-ink p-6"
              >
                <Icon className="h-9 w-9 flex-shrink-0 text-gold-bright" />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-base text-bone">{s.titulo}</h3>
                    <span className="font-mono text-[10px] text-gold-dim whitespace-nowrap">
                      {s.prazo}
                    </span>
                  </div>
                  <p className="text-sm text-bone-muted mt-1.5 leading-relaxed">{s.descricao}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
          <div>
            <h3 className="font-display text-2xl text-bone mb-2">Veja a diferença</h3>
            <p className="text-sm text-bone-muted mb-6">
              Arraste para comparar o antes e o depois de uma troca de tela.
            </p>
            <BeforeAfterSlider
              before={<PhoneIllustration cracked />}
              after={<PhoneIllustration />}
            />
          </div>

          <div>
            <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-ink-line">
              <Image
                src="/site/assistencia-reparo.webp"
                alt="Técnico abrindo um celular na bancada"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <ol className="space-y-6">
              {etapas.map((e, i) => (
                <li key={e.titulo} className="flex gap-5">
                  <span className="font-mono text-sm text-gold-dim w-6 pt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="flex-1 border-b border-ink-line pb-5">
                    <h4 className="font-display text-base text-bone">{e.titulo}</h4>
                    <p className="text-sm text-bone-muted mt-1">{e.texto}</p>
                  </div>
                </li>
              ))}
            </ol>

            <a
              href={linkWhatsApp('Olá, quero levar meu aparelho para diagnóstico.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center rounded-full bg-gold text-ink px-7 py-3.5 text-sm font-medium hover:bg-gold-bright transition-colors"
            >
              Solicitar diagnóstico gratuito
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

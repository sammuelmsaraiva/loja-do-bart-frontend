'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Instagram, MapPin, Mail } from 'lucide-react';
import { siteConfig, linkWhatsApp } from '@/lib/config';

export default function Contato() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [interesse, setInteresse] = useState('Comprar um aparelho');
  const [mensagem, setMensagem] = useState('');

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    const texto = `Olá, meu nome é ${nome}.\nInteresse: ${interesse}\nTelefone: ${telefone}\n${mensagem ? `Mensagem: ${mensagem}` : ''}`;
    window.open(linkWhatsApp(texto), '_blank');
  };

  return (
    <section id="contato" className="bg-ink py-20 lg:py-28 border-t border-ink-line">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-2 gap-12">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest2 text-gold-bright">
            Contato
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-bone mt-2 mb-8">
            Vamos conversar sobre o seu aparelho
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl border border-ink-line bg-ink-soft p-4 hover:border-gold/40 transition-colors"
            >
              <Instagram className="h-5 w-5 text-gold-bright" />
              <span className="text-sm text-bone-muted">Instagram</span>
            </a>
            
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 rounded-xl border border-ink-line bg-ink-soft p-4 hover:border-gold/40 transition-colors"
            >
              <Mail className="h-5 w-5 text-gold-bright" />
              <span className="text-sm text-bone-muted">{siteConfig.email}</span>
            </a>
            <div className="flex items-center gap-3 rounded-xl border border-ink-line bg-ink-soft p-4">
              <MapPin className="h-5 w-5 text-gold-bright" />
              <span className="text-sm text-bone-muted">{siteConfig.enderecoTexto}</span>
            </div>
          </div>
        </div>

        <motion.form
          onSubmit={enviar}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl border border-ink-line bg-ink-soft p-7 sm:p-9 h-fit"
        >
          <label className="block text-xs font-mono text-bone-muted mb-2">Nome</label>
          <input
            required
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-bone mb-5 focus:border-gold/50"
            placeholder="Seu nome completo"
          />

          <label className="block text-xs font-mono text-bone-muted mb-2">Telefone</label>
          <input
            required
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-bone mb-5 focus:border-gold/50"
            placeholder="Digite seu número"
          />

          <label className="block text-xs font-mono text-bone-muted mb-2">Interesse</label>
          <select
            value={interesse}
            onChange={(e) => setInteresse(e.target.value)}
            className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-bone mb-5 focus:border-gold/50"
          >
            <option>Comprar um aparelho</option>
            <option>Vender ou trocar meu aparelho</option>
            <option>Comprar um acessório</option>
            <option>Assistência técnica</option>
            <option>Outro assunto</option>
          </select>

          <label className="block text-xs font-mono text-bone-muted mb-2">Mensagem (opcional)</label>
          <textarea
            value={mensagem}
            onChange={(e) => setMensagem(e.target.value)}
            rows={3}
            className="w-full rounded-lg bg-ink border border-ink-line px-4 py-3 text-sm text-bone mb-6 focus:border-gold/50 resize-none"
            placeholder="Conte um pouco mais..."
          />

          <button
            type="submit"
            className="w-full rounded-full bg-gold text-ink py-3.5 text-sm font-medium hover:bg-gold-bright transition-colors"
          >
            Enviar pelo WhatsApp
          </button>
          <p className="text-[11px] text-bone-muted mt-3 text-center">
            Ao enviar, você será redirecionado ao WhatsApp com a mensagem já preenchida.
          </p>
        </motion.form>
      </div>
    </section>
  );
}

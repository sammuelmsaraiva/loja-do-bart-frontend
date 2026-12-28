import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Destaques from '@/components/Destaques';
import Catalogo from '@/components/Catalogo';
import VitrineCapinhas from '@/components/VitrineCapinhas';
import AssistenciaTecnica from '@/components/AssistenciaTecnica';
import Sobre from '@/components/Sobre';
import Depoimentos from '@/components/Depoimentos';
import Contato from '@/components/Contato';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { siteConfig } from '@/lib/config';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ElectronicsStore',
  name: siteConfig.nome,
  image: 'https://lojadobart.com.br/logo.png',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Teresina',
    addressRegion: 'PI',
    addressCountry: 'BR',
  },
  telephone: `+${siteConfig.telefoneWhats}`,
  url: 'https://lojadobart.com.br',
  sameAs: [siteConfig.instagram, siteConfig.facebook].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <Destaques />
        <Catalogo />
        <VitrineCapinhas />
        <AssistenciaTecnica />
        <Sobre />
        <Depoimentos />
        <Contato />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

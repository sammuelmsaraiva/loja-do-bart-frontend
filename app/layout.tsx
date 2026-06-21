import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://lojadobart.com.br'),
  title: {
    default: 'Loja do Bart — Smartphones, acessórios e assistência técnica em Teresina',
    template: '%s | Loja do Bart',
  },
  description:
    'Venda de smartphones novos e seminovos, acessórios originais e assistência técnica especializada em Teresina-PI. Garantia em todos os serviços.',
  keywords: [
    'loja de celulares Teresina',
    'assistência técnica de celular',
    'comprar iPhone Teresina',
    'troca de tela',
    'Loja do Bart',
  ],
  openGraph: {
    title: 'Loja do Bart — Smartphones, acessórios e assistência técnica',
    description:
      'Venda de smartphones, acessórios originais e assistência técnica especializada em Teresina-PI.',
    url: 'https://lojadobart.com.br',
    siteName: 'Loja do Bart',
    images: ['/logo.png'],
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

export type Categoria =
  | 'iPhone'
  | 'Samsung'
  | 'Xiaomi'
  | 'iPad'
  | 'Smartwatch'
  | 'Capinhas'
  | 'Acessórios';

export type Produto = {
  id: string; // precisa ser único
  nome: string;
  marca: string;
  categoria: Categoria;
  preco: number; // preço à vista em reais
  precoConsulta?: string; // texto curto acima do preço, ex: 'A partir de'
  precoParcelado?: string; // opcional: se ficar vazio, o site calcula o parcelamento sozinho
  descricao: string;
  specs: string[];
  estado: 'Novo' | 'Seminovo' | 'Novo ou Seminovo';
  icon: 'phone' | 'watch' | 'earbuds' | 'tablet';
  imagem?: string; // caminho dentro de /public, ex: '/produtos/iphone-15-pro.webp'
};

// ATENÇÃO: preços abaixo são ESTIMATIVAS de mercado (dez/2026) só para o site não ficar vazio.
// Troque pelos valores reais da loja antes de divulgar.
export const produtos: Produto[] = [
  // ───────────── iPhone ─────────────
  {
    id: 'iphone-17-pro-max',
    nome: 'iPhone 17 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 10499,
    descricao: 'O topo de linha da Apple: tela gigante, chip A19 Pro e a melhor bateria de um iPhone. Lacrado, com nota fiscal.',
    specs: ['256GB', 'Tela 6.9" Super Retina XDR 120Hz', 'Câmera tripla 48MP com zoom 8x'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/iphone-17-pro-max.webp',
  },
  {
    id: 'iphone-17-pro',
    nome: 'iPhone 17 Pro',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 9299,
    descricao: 'Desempenho Pro em tamanho confortável, corpo em alumínio e sistema de câmeras profissional. Lacrado, com nota fiscal.',
    specs: ['256GB', 'Tela 6.3" Super Retina XDR 120Hz', 'Chip A19 Pro'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/iphone-17-pro.webp',
  },
  {
    id: 'iphone-17',
    nome: 'iPhone 17',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 6499,
    descricao: 'Agora com tela de 120Hz e 256GB já na versão de entrada. Lacrado, com nota fiscal e garantia Apple.',
    specs: ['256GB', 'Tela 6.3" ProMotion 120Hz', 'Câmera dupla 48MP'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/iphone-17.webp',
  },
  {
    id: 'iphone-16-pro-max',
    nome: 'iPhone 16 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 6999,
    descricao: 'Seminovo revisado em laboratório, sem marcas de uso aparentes e bateria testada acima de 90%.',
    specs: ['256GB', 'Tela 6.9" Super Retina XDR', 'Chip A18 Pro · Titânio'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-16-pro-max.webp',
  },
  {
    id: 'iphone-16-pro',
    nome: 'iPhone 16 Pro',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 5799,
    descricao: 'Seminovo revisado, com Controle da Câmera e gravação em 4K 120fps. Bateria acima de 90%.',
    specs: ['128GB', 'Tela 6.3" Super Retina XDR', 'Chip A18 Pro · Titânio'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-16-pro.webp',
  },
  {
    id: 'iphone-16',
    nome: 'iPhone 16',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 4299,
    descricao: 'Seminovo revisado em laboratório, compatível com Apple Intelligence. Bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" Super Retina XDR', 'Chip A18 · Botão de Ação'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-16.webp',
  },
  {
    id: 'iphone-15-pro-max',
    nome: 'iPhone 15 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 5299,
    descricao: 'Seminovo revisado, corpo em titânio e zoom óptico de 5x. Bateria testada acima de 88%.',
    specs: ['256GB', 'Tela 6.7" Super Retina XDR', 'Chip A17 Pro · USB-C'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-15-pro-max.webp',
  },
  {
    id: 'iphone-15-pro',
    nome: 'iPhone 15 Pro',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 4499,
    descricao: 'Titânio, chip A17 Pro e câmera de 48MP. Seminovo revisado, com garantia da loja.',
    specs: ['128GB', 'Tela 6.1" Super Retina XDR', 'Câmera tripla 48MP'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-15-pro.webp',
  },
  {
    id: 'iphone-15',
    nome: 'iPhone 15',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 3399,
    descricao: 'Seminovo revisado, com Dynamic Island e entrada USB-C. Bateria testada acima de 88%.',
    specs: ['128GB', 'Tela 6.1" Super Retina XDR', 'Câmera 48MP'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-15.webp',
  },
  {
    id: 'iphone-14-pro-max',
    nome: 'iPhone 14 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 3999,
    descricao: 'Seminovo revisado, tela Always-On e câmera de 48MP. Ótima opção de Pro com preço de entrada.',
    specs: ['128GB', 'Tela 6.7" Super Retina XDR', 'Chip A16 Bionic'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-14-pro-max.webp',
  },
  {
    id: 'iphone-14-pro',
    nome: 'iPhone 14 Pro',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 3499,
    descricao: 'Seminovo revisado, com Dynamic Island e câmera tripla. Bateria testada acima de 85%.',
    specs: ['128GB', 'Tela 6.1" Super Retina XDR', 'Chip A16 Bionic'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-14-pro.webp',
  },
  {
    id: 'iphone-14',
    nome: 'iPhone 14',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 2699,
    descricao: 'Seminovo revisado em laboratório, ideal para quem quer o primeiro iPhone sem gastar muito.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Chip A15 Bionic'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-14.webp',
  },
  {
    id: 'iphone-13',
    nome: 'iPhone 13',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 2199,
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 85%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Chip A15 Bionic'],
    estado: 'Seminovo',
    icon: 'phone',
    imagem: '/produtos/iphone-13.webp',
  },

  // ───────────── Samsung ─────────────
  {
    id: 'galaxy-s25-ultra',
    nome: 'Galaxy S25 Ultra',
    marca: 'Samsung',
    categoria: 'Samsung',
    preco: 6299,
    descricao: 'Câmera de 200MP, S Pen integrada e Galaxy AI. Lacrado, com nota fiscal e garantia Samsung.',
    specs: ['256GB · 12GB RAM', 'Tela 6.9" Dynamic AMOLED 2X', 'Snapdragon 8 Elite'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/galaxy-s25-ultra.webp',
  },
  {
    id: 'galaxy-s25',
    nome: 'Galaxy S25',
    marca: 'Samsung',
    categoria: 'Samsung',
    preco: 3999,
    descricao: 'Compacto e potente, com Galaxy AI e 7 anos de atualizações. Lacrado, com nota fiscal.',
    specs: ['256GB · 12GB RAM', 'Tela 6.2" Dynamic AMOLED 2X', 'Câmera tripla 50MP'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/galaxy-s25.webp',
  },
  {
    id: 'galaxy-a55',
    nome: 'Galaxy A55',
    marca: 'Samsung',
    categoria: 'Samsung',
    preco: 1799,
    descricao: 'Intermediário robusto, ótimo custo-benefício para uso diário e jogos leves.',
    specs: ['128GB · 8GB RAM', 'Tela 6.6" Super AMOLED 120Hz', 'Bateria 5000mAh'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
    imagem: '/produtos/galaxy-a55.webp',
  },
  {
    id: 'galaxy-a16',
    nome: 'Galaxy A16',
    marca: 'Samsung',
    categoria: 'Samsung',
    preco: 999,
    descricao: 'O Samsung de entrada com tela grande, bateria para o dia todo e 6 anos de atualizações.',
    specs: ['128GB · 4GB RAM', 'Tela 6.7" Super AMOLED', 'Bateria 5000mAh'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/galaxy-a16.webp',
  },

  // ───────────── Xiaomi ─────────────
  {
    id: 'redmi-note-13-pro',
    nome: 'Redmi Note 13 Pro',
    marca: 'Xiaomi',
    categoria: 'Xiaomi',
    preco: 1799,
    descricao: 'Câmera de 200MP e carregamento de 67W. Lacrado, versão global com nota fiscal.',
    specs: ['256GB · 8GB RAM', 'Tela 6.67" AMOLED 120Hz', 'Câmera 200MP'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/redmi-note-13-pro.webp',
  },
  {
    id: 'redmi-note-13',
    nome: 'Redmi Note 13',
    marca: 'Xiaomi',
    categoria: 'Xiaomi',
    preco: 1299,
    descricao: 'Tela AMOLED de 120Hz e carregamento rápido, ideal para o dia a dia.',
    specs: ['256GB · 8GB RAM', 'Tela 6.67" AMOLED', 'Carregamento 33W'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
    imagem: '/produtos/redmi-note-13.webp',
  },

  // ───────────── Smartwatch ─────────────
  {
    id: 'apple-watch-se',
    nome: 'Apple Watch SE',
    marca: 'Apple',
    categoria: 'Smartwatch',
    preco: 1499,
    precoConsulta: 'A partir de',
    descricao: 'CONSULTE OS APPLE WATCHS DISPONÍVEIS EM ESTOQUE PARA VALORES MAIS ESPECÍFICOS. Modelos novos e seminovos, com garantia e nota fiscal.',
    specs: ['GPS · 40mm ou 44mm', 'Resistente à água', 'Monitoramento de saúde'],
    estado: 'Novo ou Seminovo',
    icon: 'watch',
    imagem: '/produtos/apple-watch-se.webp',
  },
  {
    id: 'apple-watch-series',
    nome: 'Apple Watch Series 10',
    marca: 'Apple',
    categoria: 'Smartwatch',
    preco: 2499,
    descricao: 'Tela maior e mais fina, ECG e detecção de apneia do sono. Seminovo revisado, com garantia.',
    specs: ['GPS · 42mm ou 46mm', 'Tela Always-On', 'ECG e oxigênio no sangue'],
    estado: 'Seminovo',
    icon: 'watch',
    imagem: '/produtos/apple-watch-series.webp',
  },

  // ───────────── iPad ─────────────
  {
    id: 'ipad-9',
    nome: 'iPad (9ª geração)',
    marca: 'Apple',
    categoria: 'iPad',
    preco: 1899,
    descricao: 'O iPad mais em conta para estudo e streaming, com botão Home e Touch ID.',
    specs: ['64GB', 'Tela 10.2" Retina', 'Chip A13 Bionic'],
    estado: 'Seminovo',
    icon: 'tablet',
    imagem: '/produtos/ipad-9.webp',
  },
  {
    id: 'ipad-10',
    nome: 'iPad (10ª geração)',
    marca: 'Apple',
    categoria: 'iPad',
    preco: 2599,
    descricao: 'Tela de 10.9" com chip A14 Bionic, ideal para estudo e produtividade.',
    specs: ['64GB', 'Tela 10.9" Liquid Retina', 'Entrada USB-C'],
    estado: 'Novo ou Seminovo',
    icon: 'tablet',
    imagem: '/produtos/ipad-10.webp',
  },
  {
    id: 'ipad-11',
    nome: 'iPad (11ª geração)',
    marca: 'Apple',
    categoria: 'iPad',
    preco: 3699,
    descricao: 'O iPad atual com chip A16 e o dobro de armazenamento na versão de entrada. Lacrado.',
    specs: ['128GB', 'Tela 11" Liquid Retina', 'Suporte ao Apple Pencil (USB-C)'],
    estado: 'Novo',
    icon: 'tablet',
    imagem: '/produtos/ipad-11.webp',
  },

  // ───────────── Capinhas ─────────────
  {
    id: 'capa-silicone',
    nome: 'Capa de silicone aveludada',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 30,
    descricao: 'Toque macio, interior em microfibra e bordas que protegem tela e câmera. Várias cores.',
    specs: ['iPhone 11 ao 17', 'Interior em microfibra', '+15 cores'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-silicone.webp',
  },
  {
    id: 'capa-transparente',
    nome: 'Capa transparente anti-impacto',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 30,
    descricao: 'Mostra a cor original do aparelho e tem cantos reforçados contra quedas. Não amarela fácil.',
    specs: ['iPhone e Samsung', 'Cantos com bolsa de ar', 'Antiamarelamento'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-transparente.webp',
  },
  {
    id: 'capa-magsafe',
    nome: 'Capa MagSafe colorida',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 35,
    descricao: 'Ímãs embutidos para carregador MagSafe, suporte veicular e carteira magnética.',
    specs: ['iPhone 12 ao 17', 'Compatível com MagSafe', 'Proteção de câmera'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-magsafe.webp',
  },
  {
    id: 'capa-fosca',
    nome: 'Capa fosca com proteção de câmera',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 69,
    descricao: 'Acabamento fosco que não marca digital, botões em metal e borda elevada nas lentes.',
    specs: ['iPhone e Samsung', 'Não marca digital', 'Botões metálicos'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-fosca.webp',
  },
  {
    id: 'capa-couro',
    nome: 'Capa de couro premium',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 75,
    descricao: 'Couro legítimo com textura croco ou lisa, costura reforçada e interior aveludado.',
    specs: ['iPhone 13 ao 17', 'Couro legítimo', 'Compatível com MagSafe'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-couro.webp',
  },
  {
    id: 'capa-estampada',
    nome: 'Capa estampada anti-impacto',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 60,
    descricao: 'Estampas exclusivas e coleções da semana. Pergunte pelos modelos disponíveis para o seu aparelho.',
    specs: ['Vários modelos', 'Cantos reforçados contra quedas', 'Impressão que não descasca'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-estampada.webp',
  },
  {
    id: 'capa-colorida',
    nome: 'Capa de couro sintético',
    marca: 'Diversas',
    categoria: 'Capinhas',
    preco: 79,
    descricao: 'Visual elegante em couro sintético, leve e fácil de limpar. Cores sóbrias e vibrantes.',
    specs: ['iPhone e Samsung', 'Fácil de limpar', '+8 cores'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/capa-colorida.webp',
  },

  // ───────────── Acessórios ─────────────
  {
    id: 'airpods-pro-premium',
    nome: 'AirPods Pro Premium',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 149.9,
    descricao: 'Fone sem fio no estilo AirPods Pro, com estojo de recarga e conexão Bluetooth rápida com iPhone e Android.',
    specs: ['Bluetooth 5.3', 'Estojo de recarga', 'Compatível com iPhone e Android'],
    estado: 'Novo',
    icon: 'earbuds',
    imagem: '/produtos/airpods-pro-premium.webp',
  },
  {
    id: 'fonte-20w',
    nome: 'Carregador USB-C 20W',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 59.9,
    descricao: 'Carregamento rápido: 50% da bateria do iPhone em cerca de 30 minutos.',
    specs: ['20W Power Delivery', 'Entrada USB-C', 'Compatível com iPhone e Android'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/fonte-20w.webp',
  },
  {
    id: 'cabo-usb-c',
    nome: 'Cabo USB-C (1m)',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 39.9,
    descricao: 'Cabo reforçado para carregar e transferir dados. Versões USB-C para USB-C e para Lightning.',
    specs: ['1 metro', 'Carregamento rápido', 'USB-C ou Lightning'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/cabo-usb-c.webp',
  },
  {
    id: 'kit-fonte-cabo',
    nome: 'Kit carregador 20W + cabo',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 79.9,
    descricao: 'Fonte USB-C de 20W com cabo de 1m: tudo o que precisa para carregar rápido, por menos do que comprar separado.',
    specs: ['Fonte 20W USB-C', 'Cabo de 1m (USB-C ou Lightning)', 'Carregamento rápido'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/kit-fonte-cabo.webp',
  },
  {
    id: 'power-bank',
    nome: 'Carregador portátil 10.000mAh',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 120,
    descricao: 'Recarrega o celular até 2 vezes longe da tomada. Saídas USB-C e USB-A.',
    specs: ['10.000mAh', 'Saída 20W', 'USB-C e USB-A'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/power-bank.webp',
  },
  {
    id: 'ring-light',
    nome: 'Ring light completa (luz + tripé)',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 150,
    descricao: 'Iluminador de LED com tripé ajustável e suporte para celular. Ideal para fotos, vídeos e lives.',
    specs: ['Luz + tripé', 'Suporte para celular', 'Intensidade e cor ajustáveis'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/ring-light.webp',
  },
  {
    id: 'suporte-moto',
    nome: 'Suporte magnético para moto',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 40,
    descricao: 'Prende no guidão e segura o celular com ímã: encaixa e solta com uma mão. Bom para GPS e entregas.',
    specs: ['Fixação com ímã', 'Prende no guidão', 'Gira 360°'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/suporte-moto.webp',
  },
  {
    id: 'pelicula-3d',
    nome: 'Película de vidro 3D',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 25,
    descricao: 'Cobre a tela inteira, com borda preta e alta resistência a riscos. Aplicação grátis na loja.',
    specs: ['Vidro temperado 9H', 'Cobertura total', 'Aplicação grátis'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/pelicula-3d.webp',
  },
  {
    id: 'pelicula-hidrogel',
    nome: 'Película de hidrogel',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 50,
    descricao: 'Flexível e autorregenerativa: pequenos riscos somem com o tempo. Cobre até telas curvas. Aplicação grátis na loja.',
    specs: ['Cobre telas curvas', 'Autorregenerativa', 'Aplicação grátis'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/pelicula-hidrogel.webp',
  },
  {
    id: 'pelicula-ceramica',
    nome: 'Película de cerâmica',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 30,
    descricao: 'Flexível e resistente a quedas, não estilhaça. Disponível em versão fosca, que reduz reflexos e digitais.',
    specs: ['Não estilhaça', 'Versão fosca ou brilhante', 'Aplicação grátis'],
    estado: 'Novo',
    icon: 'phone',
    imagem: '/produtos/pelicula-ceramica.webp',
  },
  {
    id: 'pelicula-ipad',
    nome: 'Película de iPad',
    marca: 'Diversas',
    categoria: 'Acessórios',
    preco: 69.9,
    descricao: 'Protege a tela do iPad contra riscos e pequenas quedas. Consulte o modelo; aplicação grátis na loja.',
    specs: ['Para todos os modelos de iPad', 'Proteção contra riscos', 'Aplicação grátis'],
    estado: 'Novo',
    icon: 'tablet',
    imagem: '/produtos/pelicula-ipad.webp',
  },
];

export const marcas = Array.from(new Set(produtos.map((p) => p.marca)));

// Ordem das categorias nos filtros. Só aparecem as que têm produto cadastrado.
const ordemCategorias: Categoria[] = [
  'iPhone',
  'Samsung',
  'Xiaomi',
  'iPad',
  'Smartwatch',
  'Capinhas',
  'Acessórios',
];
export const categorias: Categoria[] = ordemCategorias.filter((c) =>
  produtos.some((p) => p.categoria === c)
);

// Parcelamento mostrado no card quando o produto não tem precoParcelado próprio.
// Ajuste as regras (número de parcelas, juros) conforme a maquininha da loja.
export function parcelamento(p: Produto): string | undefined {
  if (p.precoParcelado) return p.precoParcelado;
  const vezes = p.preco >= 1000 ? 12 : p.preco >= 300 ? 6 : p.preco >= 100 ? 3 : 0;
  if (!vezes) return undefined;
  const parcela = (p.preco / vezes).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  return `ou ${vezes}x de ${parcela}`;
}

export type Servico = {
  id: string;
  titulo: string;
  descricao: string;
  prazo: string;
  icon: 'screen' | 'battery' | 'port' | 'software' | 'diagnostic' | 'recovery';
};

export const servicos: Servico[] = [
  {
    id: 'troca-de-tela',
    titulo: 'Troca de tela',
    descricao: 'Peças originais ou com certificação de qualidade, com garantia por escrito.',
    prazo: 'Em até 3h',
    icon: 'screen',
  },
  {
    id: 'troca-de-bateria',
    titulo: 'Troca de bateria',
    descricao: 'Diagnóstico de saúde da bateria antes da troca, sem custo de avaliação.',
    prazo: 'Em até 2h',
    icon: 'battery',
  },
  {
    id: 'conector-de-carga',
    titulo: 'Conector de carga',
    descricao: 'Limpeza ou substituição do conector para resolver falhas de carregamento.',
    prazo: 'Em até 2h',
    icon: 'port',
  },
  {
    id: 'atualizacao-de-software',
    titulo: 'Atualização de software',
    descricao: 'Atualização segura do sistema, sem perda de dados ou fotos.',
    prazo: 'Em até 2h',
    icon: 'software',
  },
  {
    id: 'diagnostico',
    titulo: 'Diagnóstico completo',
    descricao: 'Checagem de hardware e software em 20 pontos antes de qualquer orçamento.',
    prazo: 'Somente o valor do frete',
    icon: 'diagnostic',
  },
  {
    id: 'recuperacao-de-aparelho',
    titulo: 'Recuperação de aparelho',
    descricao: 'Aparelho não liga, molhado ou com tela quebrada? Avaliamos a recuperação.',
    prazo: 'Sob avaliação',
    icon: 'recovery',
  },
];

export type Depoimento = {
  id: string;
  nome: string;
  iniciais: string;
  nota: number;
  texto: string;
};

export const depoimentos: Depoimento[] = [
  {
    id: 't1',
    nome: 'Carla Mendes',
    iniciais: 'CM',
    nota: 5,
    texto:
      'Troquei a tela do meu iPhone em menos de uma hora e o atendimento foi muito atencioso. Recomendo de olhos fechados.',
  },
  {
    id: 't2',
    nome: 'Roberto Silva',
    iniciais: 'RS',
    nota: 5,
    texto:
      'Comprei um Galaxy seminovo e o aparelho chegou impecável, exatamente como descrito. Negócio sério.',
  },
  {
    id: 't3',
    nome: 'Fernanda Costa',
    iniciais: 'FC',
    nota: 5,
    texto:
      'Levei meu celular sem ligar mais e achei que tinha perdido tudo. Recuperaram os dados e o aparelho voltou a funcionar.',
  },
  {
    id: 't4',
    nome: 'João Pedro',
    iniciais: 'JP',
    nota: 4,
    texto:
      'Bom preço no parcelamento e equipe explicou cada detalhe da garantia antes da compra. Voltarei para o próximo upgrade.',
  },
];

export const notaMedia =
  depoimentos.reduce((acc, d) => acc + d.nota, 0) / depoimentos.length;

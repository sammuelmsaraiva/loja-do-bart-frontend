export type Categoria =
  | 'iPhone'
  | 'Samsung'
  | 'Xiaomi'
  | 'Acessórios'
  | 'Smartwatch'
  | 'iPad'
  | 'Redmi'
  | 'Galaxy';

export type Produto = {
  id: string;
  nome: string;
  marca: string;
  categoria: Categoria;
  preco: number; // número para produtos com preço fixo, string para "Consultar preço"
  precoConsulta?: string;
  precoParcelado?: string;
  descricao: string;
  specs: string[];
  estado: 'Novo' | 'Seminovo' | 'Novo ou Seminovo';
  icon: 'phone' | 'watch' | 'earbuds' | 'tablet';
  imagem?: string; // caminho dentro de /public, ex: '/produtos/iphone-15-pro.jpg'
};

export const produtos: Produto[] = [
  {
    id: 'iphone-17-256',
    nome: 'iPhone 17 Pro Max ',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 7800,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-17-256',
    nome: 'iPhone 17 Pro ',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-17-256',
    nome: 'iPhone 17',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-16-256',
    nome: 'iPhone 16 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-16-256',
    nome: 'iPhone 16 Pro ',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-16-256',
    nome: 'iPhone 16',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-15-256',
    nome: 'iPhone 15 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-15-pro-128',
    nome: 'iPhone 15 Pro',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 6299,
    precoParcelado: '12x de R$ 524,92',
    descricao: 'Titânio, chip A17 Pro e câmera de 48MP. Lacrado, com nota fiscal e garantia.',
    specs: ['128GB', 'Tela 6.1" Super Retina XDR', 'Câmera tripla 48MP'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-15-256',
    nome: 'iPhone 15',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-14-256',
    nome: 'iPhone 14 Pro Max',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-14-256',
    nome: 'iPhone 14 Pro',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-14-256',
    nome: 'iPhone 14',
    marca: 'Apple',
    categoria: 'iPhone' ,
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'iphone-13-128',
    nome: 'iPhone 13',
    marca: 'Apple',
    categoria: 'iPhone',
    preco: 3199,
    precoParcelado: '10x de R$ 319,90',
    descricao: 'Aparelho seminovo revisado em laboratório, bateria testada acima de 90%.',
    specs: ['128GB', 'Tela 6.1" OLED', 'Bateria 91%'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'galaxy-a55-128',
    nome: 'Galaxy A55',
    marca: 'Samsung',
    categoria: 'Galaxy',
    preco: 1899,
    precoParcelado: '10x de R$ 189,90',
    descricao: 'Intermediário robusto, ótimo custo-benefício para uso diário e jogos leves.',
    specs: ['128GB', 'Tela 6.6" AMOLED', 'Bateria 5000mAh'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
  {
    id: 'redmi-note-13',
    nome: 'Redmi Note 13',
    marca: 'Xiaomi',
    categoria: 'Redmi',
    preco: 1399,
    precoParcelado: '10x de R$ 139,90',
    descricao: 'Tela AMOLED de 120Hz e carregamento rápido, ideal para o dia a dia.',
    specs: ['256GB', 'Tela 6.67" AMOLED', 'Carregamento 33W'],
    estado: 'Novo ou Seminovo',
    icon: 'phone',
  },
    {
    id: 'apple-watch-se',
    nome: 'Apple Watchs',
    marca: 'Apple',
    categoria: 'Smartwatch',
    preco: 699,
    descricao: 'CONSULTAR APPLE WATCHS DISPONÍVEIS EM ESTOQUE PARA VALORES MAIS ESPECÍFICOS. Modelos novos e seminovos, com garantia e nota fiscal.',
    specs: ['GPS', 'Resistente à água', 'Monitoramento de saúde'],
    estado: 'Novo ou Seminovo',
    icon: 'watch',
  },
  {
    id: 'ipad-9',
    nome: 'iPad (9ª geração)',
    marca: 'Apple',
    categoria: 'iPad',
    preco: 3499,
    precoParcelado: '12x de R$ 291,58',
    descricao: 'Tela de 10.9" com chip A14 Bionic, ideal para estudo e produtividade.',
    specs: ['64GB', 'Tela 10.9" Liquid Retina', 'Suporte ao Apple Pencil'],
    estado: 'Novo ou Seminovo',
    icon: 'tablet',
  },
  {
    id: 'ipad-10',
    nome: 'iPad (10ª geração)',
    marca: 'Apple',
    categoria: 'iPad',
    preco: 3499,
    precoParcelado: '12x de R$ 291,58',
    descricao: 'Tela de 10.9" com chip A14 Bionic, ideal para estudo e produtividade.',
    specs: ['64GB', 'Tela 10.9" Liquid Retina', 'Suporte ao Apple Pencil'],
    estado: 'Novo ou Seminovo',
    icon: 'tablet',
  },
  {
    id: 'ipad-11',
    nome: 'iPad (11ª geração)',
    marca: 'Apple',
    categoria: 'iPad',
    preco: 3499,
    precoParcelado: '12x de R$ 291,58',
    descricao: 'Tela de 10.9" com chip A14 Bionic, ideal para estudo e produtividade.',
    specs: ['64GB', 'Tela 10.9" Liquid Retina', 'Suporte ao Apple Pencil'],
    estado: 'Novo ou Seminovo',
    icon: 'tablet',
  },
 ];

export const marcas = Array.from(new Set(produtos.map((p) => p.marca)));
export const categorias: Categoria[] = [
  'iPhone',
  'Samsung',
  'Xiaomi',
  'Redmi',
  'Acessórios',
  'Smartwatch',
  'iPad',
  'Galaxy',
];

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
    descricao: 'Aparelho não liga, mojado ou com tela quebrada? Avaliamos a recuperação.',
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

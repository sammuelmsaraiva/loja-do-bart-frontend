# Loja do Bart — Site institucional

Frontend completo em Next.js 14 + TypeScript + Tailwind + Framer Motion.

## O que já funciona

- Hero, Destaques, Catálogo (com busca, filtro por categoria/marca/preço),
  Assistência Técnica (com slider antes/depois interativo), Sobre, Depoimentos
  e Contato.
- Todo botão de produto e de orçamento já abre o WhatsApp com a mensagem
  preenchida automaticamente.
- SEO básico: metatags, Open Graph, sitemap.xml, robots.txt e dados
  estruturados (schema.org) para loja.
- Responsivo, com foco visível no teclado e respeito a "redução de
  movimento" do sistema.

## Antes de publicar — edite isto primeiro

Abra `lib/config.ts` e troque pelos dados reais da loja:

- `telefoneWhats`: seu número com DDI 55 + DDD + número, só números.
- `instagram`, `facebook`, `email`, `enderecoTexto`.
- `googleMapsEmbed`: pegue o link de "Incorporar mapa" do Google Maps na
  localização real da loja e cole aqui.

Os produtos de exemplo estão em `lib/data.ts` — troque por preço, modelo e
descrição reais. Cada produto pode ter uma foto real: salve a imagem em
`public/produtos/` e adicione o campo `imagem: '/produtos/nome-do-arquivo.jpg'`
no produto correspondente (veja `public/produtos/LEIA-ME.txt`). Produtos sem
esse campo continuam mostrando o ícone de linha como reserva.

**Sobre a logo**: a imagem que você enviou tem uma marca de água repetida
(parece prévia de site de criação de logo, não o arquivo final). Funciona
para teste, mas antes de publicar de verdade vale substituir
`public/logo.png` pelo arquivo original sem marca de água, em alta
resolução — senão a marca de água aparece no site ao vivo.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000

## Publicando gratuitamente (Vercel)

1. Crie uma conta em vercel.com (pode entrar com GitHub).
2. Suba esta pasta para um repositório no GitHub (ou use `vercel` via CLI:
   `npx vercel`).
3. Na Vercel, clique em "Add New Project", selecione o repositório e
   clique em "Deploy". Não precisa configurar nada — o projeto já está
   pronto para build automático.
4. Em poucos minutos você recebe uma URL gratuita
   (ex: `loja-do-bart.vercel.app`). Se já tiver um domínio próprio, dá para
   conectar nas configurações do projeto, em "Domains".

## Próximos passos

O back-end (painel administrativo para cadastrar produtos, banco de dados,
autenticação) ainda não está incluído nesta entrega — fica para a próxima
etapa.

🐾 Loja do Bart — Site Institucional
Bem-vindo ao repositório da Loja do Bart! Este é um site institucional moderno, rápido e totalmente responsivo, construído com o que há de melhor no ecossistema web atual para garantir uma excelente experiência de usuário e um ótimo ranqueamento no Google.
🛠️ Tech Stack
Framework: Next.js 14 (App Router)
Linguagem: TypeScript
Estilização: Tailwind CSS
Animações: Framer Motion
🚀 O que o projeto já faz?
O site já está com a estrutura principal 100% funcional e conta com:
Páginas e Seções: Hero, Destaques, Sobre Nós, Depoimentos, Contato e uma página de Assistência Técnica com um slider interativo de "Antes/Depois" (perfeito para mostrar reparos!).
Catálogo Completo: Sistema de busca e filtros inteligentes por categoria, marca e preço.
Foco em Conversão: Qualquer botão de produto ou solicitação de orçamento já abre o WhatsApp direto, com uma mensagem personalizada preenchida automaticamente.
SEO de Ponta: Já configurado com MetaTags, Open Graph (para redes sociais), sitemap.xml, robots.txt e dados estruturados (schema.org) para o Google entender que é uma loja.
Acessibilidade: Design totalmente responsivo, suporte a navegação por teclado e respeito à preferência de "redução de movimento" do sistema do usuário.
⚙️ Configurações Iniciais (Antes de publicar)
Para colocar o site no ar com a cara do cliente, você só precisa ajustar dois arquivos:
1. Dados de Contato e Redes Sociais
Abra o arquivo lib/config.ts e insira as informações reais da loja:
telefoneWhats: O número no formato 55 + DDD + Número (apenas números).
instagram, facebook e email.
googleMapsEmbed: Vá no Google Maps, busque o endereço da loja, clique em "Compartilhar" > "Incorporar mapa" e cole o link gerado aqui.
2. Produtos e Imagens
Os produtos de teste estão em lib/data.ts. Substitua-os pelos modelos, preços e descrições reais.
Como adicionar fotos: Salve a imagem em public/produtos/ e adicione o caminho no arquivo de dados: imagem: '/produtos/nome-do-arquivo.jpg'.
Dica: Se um produto ficar sem imagem, o site exibe um ícone elegante como placeholder automaticamente. (Dê uma olhada em public/produtos/LEIA-ME.txt para mais detalhes).
⚠️ Nota importante sobre a Logo:
A imagem atual em public/logo.png está com uma marca d'água repetida (daquelas ferramentas de preview de logo). Ela funciona bem para testes, mas lembre-se de substituí-la pelo arquivo original em alta resolução antes de colocar o site oficialmente no ar!
💻 Como rodar o projeto localmente
Para subir o projeto na sua máquina, siga o padrão do Node:
Bash
# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev
Pronto! Agora é só abrir http://localhost:3000 no seu navegador.
☁️ Como publicar gratuitamente (Vercel)
O projeto foi otimizado para a Vercel, então o deploy é feito em poucos cliques:
Crie uma conta em vercel.com (dá para conectar com seu GitHub).
Suba esta pasta para um repositório no seu GitHub (ou use a CLI da Vercel via npx vercel).
Na Vercel, clique em "Add New Project", selecione o repositório deste projeto e clique em "Deploy".
Não precisa mexer em nenhuma configuração de build. Em menos de 2 minutos você terá uma URL gratuita (ex: loja-do-bart.vercel.app).
Nota: Se o cliente já tiver um domínio próprio (ex: www.lojadobart.com.br), é super simples de conectar direto na aba "Domains" dentro das configurações do projeto na Vercel.
🔮 Próximos Passos
Esta entrega foca 100% na experiência institucional e do cliente (Frontend). O Back-end (painel administrativo para cadastrar produtos direto pelo site, banco de dados e controle de estoque) está planejado para a próxima etapa de desenvolvimento! 🚀

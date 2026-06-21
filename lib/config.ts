// Edite estes valores com os dados reais da loja.
// Depois do deploy, isso é a primeira coisa a configurar.

export const siteConfig: {
  nome: string;
  telefoneWhats: string;
  instagram: string;
  facebook?: string;
  enderecoTexto: string;
  email: string;
} = {
  nome: 'Loja do Bart',
  telefoneWhats: '5586988641800', // formato: 55 + DDD + número, sem espaços ou símbolos
  instagram: 'https://instagram.com/lojadobart.pi',
  enderecoTexto: 'Teresina, PI',
  email: 'sammuelmsaraiva1114@icloud.com',
};

export function linkWhatsApp(mensagem: string) {
  const texto = encodeURIComponent(mensagem);
  return `https://wa.me/${siteConfig.telefoneWhats}?text=${texto}`;
}
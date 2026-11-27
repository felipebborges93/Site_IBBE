export interface NewsPost {
  slug: string;
  title: string;
  /** Data de publicação (AAAA-MM-DD). */
  date: string;
  excerpt: string;
  paragraphs: string[];
}

export const news: NewsPost[] = [
  {
    slug: "culto-de-natal-e-culto-da-virada-2026",
    title: "Culto de Natal e Culto da Virada com Ceia encerram 2026 na IBBE",
    date: "2026-11-27",
    excerpt:
      "No domingo, 20 de dezembro, a igreja realiza a Assembleia Matinal e o Culto de Natal. No dia 31, o Culto da Virada com Ceia.",
    paragraphs: [
      "A Igreja Batista Bethel em Resende convida moradores de Vila Isabel, dos bairros vizinhos e amigos de toda a cidade para dois momentos especiais de celebração neste fim de ano.",
      "No domingo, 20 de dezembro de 2026, a programação começa com a Assembleia Matinal, para a eleição da nova comissão de indicação, e segue com o Culto de Natal, à noite. Na quinta-feira, 31 de dezembro, acontece o Culto da Virada com Ceia: um culto de gratidão e consagração do novo ano, com a celebração da Ceia do Senhor.",
      "Os horários de cada encontro ainda serão definidos e divulgados em breve. Os cultos acontecem na R. Treze, s/nº, em Vila Isabel, Resende (RJ), e você não precisa ser membro nem avisar antes para participar.",
      "Antes disso, no domingo, 13 de dezembro, a igreja realiza o Dia da Bíblia, com evangelismo no bairro pela manhã, e o PGzão, a grande celebração dos Pequenos Grupos, com lanche compartilhado.",
    ],
  },
  {
    slug: "acao-social-em-vila-isabel",
    title: "Ação Social em Vila Isabel: cestas básicas, jantar e projetos para crianças",
    date: "2026-11-27",
    excerpt:
      "Cerca de 15 cestas básicas por mês, quase 100 crianças jantando toda quinta-feira e dois projetos para meninas e meninos.",
    paragraphs: [
      "Amar e ajudar o próximo é um dos valores da Igreja Batista Bethel em Resende, e ele se traduz em ações concretas em Vila Isabel e nos bairros vizinhos.",
      "O ministério de ação social distribui cerca de 15 cestas básicas por mês a famílias em situação de vulnerabilidade. Quem precisa de ajuda pode procurar qualquer membro da igreja, que está orientado a encaminhar o pedido ao ministério.",
      "Toda quinta-feira, depois do Bethel Kids, a igreja serve um jantar a quase 100 crianças. O Projeto Doce Amor oferece aulas de culinária para meninas de 5 a 16 anos, gratuitas, com duas chefs formadas em confeitaria, e os Embaixadores do Rei reúnem meninos de 9 a 17 anos toda sexta-feira, às 19h30.",
      "Quem quiser ajudar pode doar cestas básicas e produtos de higiene pessoal, que são os itens de que mais precisamos, ser voluntário ou contribuir pela página de doações. Para saber como, fale com a igreja pelo WhatsApp (24) 99203-7665.",
    ],
  },
  {
    slug: "primeira-visita-igreja-batista-bethel",
    title: "O que esperar da sua primeira visita à Igreja Batista Bethel em Resende",
    date: "2026-11-27",
    excerpt:
      "Sem código de vestimenta, com equipe de boas-vindas, culto infantil, rampa de acesso e ponto de ônibus perto da porta.",
    paragraphs: [
      "Visitar uma igreja pela primeira vez pode gerar dúvidas. Na IBBE, o ambiente é acolhedor e informal: não há código de vestimenta, e você não precisa ser membro nem avisar antes. Na porta, a equipe de boas-vindas recebe os visitantes e apresenta o espaço.",
      "Aos domingos, o Culto da Manhã é às 08h30, a Escola Bíblica Dominical vai das 10h às 11h, para todas as idades, e o Culto da Noite começa às 18h. Os cultos duram entre 1h30 e 2h. Durante a pregação, as crianças vão para o culto infantil. Na quinta-feira, às 19h30, acontece o Bethel Kids, e na sexta-feira, às 07h30, a reunião de oração Sexta na Brecha.",
      "Estamos na R. Treze, s/nº, em Vila Isabel, numa rua residencial e tranquila. O ônibus passa em frente à igreja e o ponto fica a cerca de 100 metros da entrada. O templo tem rampa de acesso, banheiro adaptado e fraldário.",
      "Se não puder vir, você acompanha os cultos pelo canal da igreja no YouTube e pode enviar um pedido de oração pelo site, inclusive de forma anônima.",
    ],
  },
];

export function getNewsBySlug(slug: string): NewsPost | undefined {
  return news.find((post) => post.slug === slug);
}

export function formatNewsDate(iso: string): string {
  return new Date(`${iso}T12:00:00-03:00`).toLocaleDateString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

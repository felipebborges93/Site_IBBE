export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: "roupas",
    question: "Como devo me vestir para ir a um culto?",
    answer: "Venha como se sentir mais confortável! Nossa comunidade é acolhedora e informal. Não há código de vestimenta obrigatório.",
  },
  {
    id: "criancas",
    question: "Existe espaço preparado para crianças durante o culto?",
    answer: "Sim! Nos cultos de domingo, durante a pregação, as crianças vão para o culto infantil. E toda quinta-feira, às 19h30, acontece o Bethel Kids, para crianças e adolescentes de 4 a 17 anos, com atividades lúdicas e ensino bíblico seguro.",
  },
  {
    id: "estacionamento",
    question: "A igreja possui estacionamento ou local para parar?",
    answer: "A R. Treze é calma e residencial, permitindo estacionamento tranquilo e seguro em frente e nas proximidades do templo.",
  },
  {
    id: "visita",
    question: "Preciso ser membro ou avisar antes para participar?",
    answer: "Absolutamente não! Nossas portas estão sempre abertas para receber você e sua família. Sinta-se em casa.",
  },
  {
    id: "acessibilidade",
    question: "O templo tem acessibilidade?",
    answer: "Sim. Há rampa de acesso ao templo e aos demais espaços, banheiro adaptado e fraldário.",
  },
  {
    id: "onibus",
    question: "Como chego de ônibus?",
    answer: "O ônibus passa em frente à igreja, e o ponto fica a cerca de 100 metros da entrada.",
  },
  {
    id: "duracao",
    question: "Quanto tempo dura um culto?",
    answer: "Os cultos duram entre 1h30 e 2h.",
  },
];

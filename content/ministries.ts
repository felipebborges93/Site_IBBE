export interface MinistryDetail {
  label: string;
  value: string;
}

export interface Ministry {
  id: string;
  name: string;
  /** Resumo curto (usado em cartões). */
  summary: string;
  /** Texto completo (página de programas). */
  description: string;
  details: MinistryDetail[];
}

export const ministries: Ministry[] = [
  {
    id: "louvor",
    name: "Louvor & Adoração",
    summary: "Música congregacional que direciona o olhar para Jesus e expressa a voz de toda a igreja reunida.",
    description:
      "O ministério de Louvor & Adoração cuida da música nos nossos cultos: uma música congregacional, que direciona o olhar para Jesus e dá voz a toda a igreja reunida. Quem sente vontade de servir cantando ou tocando é recebido com carinho, e a entrada na equipe acontece por meio de uma audição. Os ensaios costumam ser aos domingos, de manhã e à tarde.",
    details: [
      { label: "Como participar", value: "Por audição" },
      { label: "Ensaios", value: "Geralmente aos domingos, às 8h e às 16h" },
    ],
  },
  {
    id: "kids",
    name: "Bethel Kids",
    summary: "Cuidado afetuoso e aprendizado bíblico lúdico para as crianças, toda quinta-feira às 19h30.",
    description:
      "O Bethel Kids é o nosso ministério para crianças e adolescentes de 4 a 17 anos. Toda quinta-feira, às 19h30, eles aprendem a Bíblia de forma lúdica e segura, com cuidado afetuoso dos servos da igreja. As atividades acontecem no templo e em outras cinco salas de aula, e ao final do encontro todos jantam juntos. Os pais precisam fazer a inscrição das crianças e informam no cadastro qualquer alergia alimentar.",
    details: [
      { label: "Quando", value: "Toda quinta-feira, às 19h30" },
      { label: "Faixa etária", value: "De 4 a 17 anos" },
      { label: "Onde", value: "No templo e em outras 5 salas de aula" },
      { label: "Inscrição", value: "Feita pelos pais" },
    ],
  },
  {
    id: "juventude",
    name: "Juventude Bethel",
    summary: "Amizade verdadeira, encontros descontraídos e engajamento social de jovens e adolescentes.",
    description:
      "A Juventude Bethel é o espaço de amizade verdadeira, encontros descontraídos e engajamento social para jovens e adolescentes de 10 a 35 anos. O ministério não tem atividades fixas na semana. Para saber quando será o próximo encontro, fale com a igreja pelo WhatsApp ou pela página de contato.",
    details: [
      { label: "Faixa etária", value: "De 10 a 35 anos" },
      { label: "Encontros", value: "Sem atividades fixas; consulte a igreja" },
    ],
  },
  {
    id: "acao-social",
    name: "Ação Social Vila Isabel",
    summary: "Assistência emergencial, distribuição de cestas básicas e suporte humanitário a quem mais necessita.",
    description:
      "O ministério de Ação Social Vila Isabel faz, na prática, o que acreditamos sobre amar o próximo: oferece assistência emergencial, distribui cestas básicas e dá suporte humanitário a quem mais precisa em Resende. São cerca de 15 cestas básicas por mês. Qualquer pessoa pode pedir ajuda a um membro da igreja, e todos estão orientados a encaminhar o pedido ao ministério. Conheça os projetos na página de ação social.",
    details: [
      { label: "Cestas básicas", value: "Cerca de 15 por mês" },
      { label: "Como pedir ajuda", value: "A qualquer membro da igreja, que encaminha ao ministério" },
    ],
  },
  {
    id: "comunicacao",
    name: "Comunicação & Mídia",
    summary: "Transmissões ao vivo, fotografia e sonorização para alcançar quem está longe do templo.",
    description:
      "O ministério de Comunicação & Mídia cuida das transmissões ao vivo, da fotografia e da sonorização, para que a vida da igreja alcance também quem está longe do templo. Não é preciso ter experiência: basta uma aptidão mínima com o equipamento que será operado, e o ministério realiza treinamentos regularmente.",
    details: [
      { label: "Experiência", value: "Não é necessária, só aptidão mínima com o equipamento" },
      { label: "Treinamento", value: "Realizado regularmente pelo ministério" },
    ],
  },
  {
    id: "acolhimento",
    name: "Boas-Vindas & Acolhimento",
    summary: "O primeiro aperto de mão e o abraço na porta: orientar os visitantes e garantir que se sintam em casa.",
    description:
      "O ministério de Boas-Vindas & Acolhimento, também chamado de ministério de recepção, cuida do primeiro aperto de mão e do abraço na porta. A equipe orienta os visitantes e procura garantir que quem chega se sinta em casa. Qualquer membro da igreja, a partir de 12 anos, pode participar.",
    details: [{ label: "Quem pode participar", value: "Qualquer membro a partir de 12 anos" }],
  },
];

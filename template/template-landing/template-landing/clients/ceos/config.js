// Colégio CEOS: textos e dados da demonstração. Composição em pagina.mjs; aparência em style.css.
// Base: material público da escola descrito no briefing. Não acrescentar dados sem confirmação.
window.SITE_CONFIG = {
  nome: "Colégio CEOS",
  url: "https://joaogarcezsc.github.io/landing-pages-escolas/ceos/",
  corTema: "#071b55",
  logo: { arquivo: "assets/images/logo.webp", alt: "Logomarca do Colégio CEOS", texto: "Colégio CEOS" },
  favicon: "assets/icons/favicon.png",
  fontes: ["nunito-italic.woff2", "dmsans.woff2"],
  seo: {
    titulo: "Colégio CEOS | Demonstração conceitual de site",
    descricao: "Proposta independente e não oficial de site para o Colégio CEOS: Educação Infantil e Ensino Fundamental.",
    imagemSocial: "assets/images/social.jpg",
  },

  // PENDENTE: número oficial não confirmado. Ao confirmar: só números, com 55 e DDD.
  contato: {
    whatsapp: "",
  },

  // Perguntas do atendimento personalizado (lógica em src/demo/atendimento.mjs)
  atendimento: {
    saudacao: "Olá! Como o CEOS pode ajudar?",
    convite: "Responda a poucas perguntas e a conversa já chega pronta à escola.",
    etapas: ["Educação Infantil", "Ensino Fundamental"],
    interesse: {
      rotulo: "Turno de preferência", pergunta: "Qual turno combina com a família?",
      ajuda: "A escola confirma os turnos e as vagas disponíveis.",
      opcoes: ["Manhã", "Tarde", "Ainda não sei"],
    },
    assuntos: ["Secretaria", "Financeiro", "Cantina", "Outro assunto"],
    detalheMatricula: "Matrículas 2027, por etapa",
  },

  hero: {
    titulo: "A essência que *abraça* e *conecta* com os seus *sonhos.*", // frase publicada pela escola
    texto: "Da primeira descoberta aos grandes projetos: Educação Infantil e Ensino Fundamental com respeito, afeto e acolhimento.",
  },
  sobre: {
    titulo: "O saber está no nome. O cuidado, no dia a dia.",
    textos: [
      "CEOS é o Centro Educacional O Saber, em São Cristóvão, Sergipe. Uma escola que fala de aprendizagem e de afeto na mesma frase.",
      "Porque criança aprende melhor quando se sente respeitada, acolhida e livre para perguntar.",
    ],
  },
  etapas: [
    { nome: "Educação Infantil", texto: "O começo de tudo. Brincar, conviver, experimentar e descobrir o mundo com acolhimento." },
    { nome: "Ensino Fundamental", texto: "Novas perguntas, mais autonomia e conhecimento que cresce junto com o aluno." },
  ],
  proposta: {
    titulo: "Aqui o seu filho encontra",
    itens: [
      { icone: "maos", nome: "Respeito", texto: "Cada criança tem uma história, um tempo e um jeito próprio de aprender." },
      { icone: "coracao", nome: "Afeto e acolhimento", texto: "Vínculo que dá segurança para tentar, errar e tentar de novo." },
      { icone: "mente", nome: "Desenvolvimento emocional e cognitivo", texto: "Sentir e pensar caminham juntos na formação de cada aluno." },
    ],
  },
  galeria: {
    titulo: "O dia a dia merece ser visto",
    texto: "Estes espaços estão reservados para fotos da escola, com a autorização das famílias.",
    itens: ["Descobertas", "Convivência", "Aprendizagem", "Momentos especiais"],
  },
  acesso: {
    titulo: "Acesso rápido",
    texto: "Os canais que a família já usa, reunidos em um só lugar. Nesta demonstração, os atalhos são apenas visuais.",
    itens: [
      { icone: "secretaria", nome: "Secretaria", texto: "Documentos e matrículas" },
      { icone: "financeiro", nome: "Financeiro", texto: "Mensalidades e pagamentos" },
      { icone: "cantina", nome: "Cantina", texto: "Atendimento da cantina" },
    ],
  },
  contato_final: {
    titulo: "Vamos conversar sobre o *futuro* do seu filho?",
    texto: "Tire dúvidas, conheça a proposta e fale sobre as matrículas 2027.",
  },
  credito: { nome: "João Manoel", url: "https://www.instagram.com/joaomanoelcg/" },
};

// Colégio El Shadday: textos e dados da demonstração. Composição em pagina.mjs; aparência em style.css.
// Não informar há quantos anos a escola existe: as fontes se contradizem (39 e 40 anos).
window.SITE_CONFIG = {
  nome: "Colégio El Shadday",
  url: "https://joaogarcezsc.github.io/landing-pages-escolas/elshaday/",
  corTema: "#f4f0d2",
  logo: { arquivo: "assets/images/logo.webp", alt: "Colégio El Shadday" },
  favicon: "assets/icons/favicon.svg",
  fontes: ["gabarito.woff2", "karla.woff2"],
  seo: {
    titulo: "Colégio El Shadday | Demonstração conceitual de site",
    descricao: "Proposta independente e não oficial de site para o Colégio El Shadday: da Educação Infantil ao Ensino Médio.",
    imagemSocial: "assets/images/social.jpg",
  },

  // PENDENTE: número oficial não confirmado. Ao confirmar: só números, com 55 e DDD.
  contato: {
    whatsapp: "",
  },

  // Perguntas do atendimento personalizado (lógica em src/demo/atendimento.mjs)
  atendimento: {
    saudacao: "Que bom ter você aqui. Por onde começamos?",
    convite: "Responda a poucas perguntas e a conversa já chega pronta à escola.",
    etapas: ["Educação Infantil", "Ensino Fundamental", "Ensino Médio"],
    interesse: {
      rotulo: "Turno de preferência", pergunta: "Qual turno combina com a família?",
      ajuda: "A escola confirma os turnos e as vagas disponíveis.",
      opcoes: ["Manhã", "Tarde", "Ainda não sei"],
    },
    assuntos: ["Lista de materiais", "Localização", "Trabalhe conosco", "Catálogo de empreendedores", "Outro assunto"],
  },

  hero: {
    titulo: "Formando Estrelas",
    texto: "Toda criança chega com um brilho próprio. Aqui, ela encontra espaço para crescer com ele, da Educação Infantil ao Ensino Médio.",
  },
  sobre: {
    texto: "Uma estrela não nasce pronta. Ela ganha forma com tempo, calor e cuidado. É assim que o Colégio El Shadday fala de educação: acompanhando cada estudante, do primeiro rabisco ao último ano do Ensino Médio.",
    nota: "No Conjunto Eduardo Gomes",
  },
  etapas: {
    titulo: "Cada etapa desenha uma constelação",
    itens: [
      { nome: "Educação Infantil", texto: "Os primeiros pontos de luz: brincar, imaginar e conviver." },
      { nome: "Ensino Fundamental", texto: "As ligações aparecem: ler o mundo, perguntar e construir conhecimento." },
      { nome: "Ensino Médio", texto: "O desenho se completa: escolhas, projetos e o próximo passo." },
    ],
  },
  vozes: {
    titulo: "Nas palavras da própria escola",
    itens: [
      { frase: "Formando Estrelas", texto: "O lema que acompanha a comunicação do colégio e resume um jeito de olhar para cada aluno." },
      { frase: "Nós acreditamos em você!", texto: "A mensagem aos estudantes na campanha de preparação para o ENEM 2026." },
      { frase: "Família El Shadday", texto: "É como a escola chama sua comunidade, que tem até um catálogo próprio de empreendedores." },
    ],
  },
  galeria: {
    titulo: "Um álbum à espera das suas histórias",
    texto: "Molduras reservadas para fotos da escola, com a autorização das famílias.",
    itens: ["Primeiras descobertas", "Vida em comunidade", "Projetos e estudos", "Celebrações"],
  },
  acesso: {
    titulo: "Tudo o que a família procura, à mão",
    texto: "Os atalhos da página de links da escola, agora dentro do site. Nesta demonstração, eles são apenas visuais.",
    itens: [
      { icone: "lista", nome: "Lista de Materiais" },
      { icone: "catalogo", nome: "Catálogo de Empreendedores da Família El Shadday" },
      { icone: "zap", nome: "WhatsApp 1" },
      { icone: "zap", nome: "WhatsApp 2" },
      { icone: "pin", nome: "Localização" },
      { icone: "maleta", nome: "Trabalhe Conosco" },
    ],
  },
  contato_final: {
    titulo: "A próxima estrela pode ser da sua família",
    texto: "Converse com a escola, tire suas dúvidas e descubra como começar.",
  },
  credito: { nome: "João Manoel", url: "https://www.instagram.com/joaomanoelcg/" },
};

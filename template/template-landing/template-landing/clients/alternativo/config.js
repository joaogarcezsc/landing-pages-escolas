// Colégio Alternativo: textos e dados da demonstração. Composição em pagina.mjs; aparência em style.css.
// Não publicar sem confirmação: telefones, tempo de funcionamento e lista de ambientes físicos.
window.SITE_CONFIG = {
  nome: "Colégio Alternativo",
  url: "https://joaogarcezsc.github.io/landing-pages-escolas/alternativo/",
  corTema: "#032b4b",
  logo: { arquivo: "assets/images/logo.webp", alt: "Colégio Alternativo" },
  favicon: "assets/icons/favicon.png",
  fontes: ["archivo.woff2"],
  seo: {
    titulo: "Colégio Alternativo | Demonstração conceitual de site",
    descricao: "Proposta independente e não oficial de site para o Colégio Alternativo: do Infantil ao Médio, em São Cristóvão/SE.",
    imagemSocial: "assets/images/social.jpg",
  },

  // PENDENTE: número oficial não confirmado. Ao confirmar: só números, com 55 e DDD.
  contato: {
    whatsapp: "",
  },

  // Perguntas do atendimento personalizado (lógica em src/demo/atendimento.mjs)
  atendimento: {
    saudacao: "Qual conexão você procura?",
    convite: "Responda a poucas perguntas e a conversa já chega pronta à escola.",
    etapas: ["Educação Infantil", "Ensino Fundamental", "Ensino Médio"],
    interesse: {
      rotulo: "Interesse", pergunta: "Integral ou regular?",
      ajuda: "A escola confirma vagas, horários e etapas atendidas.",
      opcoes: ["Ensino Integral", "Ensino regular", "Quero conhecer os dois"],
    },
    assuntos: ["Secretaria", "Direção", "Financeiro", "Cantina", "Coordenação", "Uniformes e Papelaria", "Música, robótica e esporte", "Outro assunto"],
    detalheMatricula: "Matrículas 2027, por etapa",
  },

  hero: {
    titulo: "Educando e|construindo|*conexões*", // frase da biografia da escola, sem o tempo de funcionamento
    texto: "Do Infantil ao Médio, com Integral, música, tecnologia, robótica, esporte e cultura no mesmo circuito.",
  },
  faixa: ["Ensino Integral", "Música", "Tecnologia e Robótica", "Esporte e Cultura", "Matrículas 2027"],
  etapas: {
    titulo: "Um caminho inteiro, sem trocar de rumo",
    texto: "Em São Cristóvão, Sergipe, o Colégio Alternativo acompanha o estudante do Infantil ao Médio. Cada etapa prepara a próxima conexão.",
    itens: [
      { nome: "Infantil", completo: "Educação Infantil", texto: "Curiosidade ligada: brincar, conviver e experimentar." },
      { nome: "Fundamental", completo: "Ensino Fundamental", texto: "Repertório em expansão: investigar, criar e compartilhar." },
      { nome: "Médio", completo: "Ensino Médio", texto: "Energia com direção: escolhas, autonomia e futuro." },
    ],
  },
  integral: {
    titulo: "Mais tempo para aprender",
    texto: "No Ensino Integral, a escola divulga mais tempo de aprendizado, acolhimento e rotina completa.",
    nota: "Divulgado para 2027, da Educação Infantil ao 9º ano.",
  },
  atividades: {
    titulo: "Onde o talento ganha energia",
    musica: { nome: "Música", texto: "Criatividade, foco e coordenação desde cedo.", itens: ["Violão", "Flauta", "Ritmo", "Canto"] },
    robotica: { nome: "Tecnologia e Robótica", texto: "Aprender fazendo: montar, programar, testar e tentar outra vez." },
    esporte: { nome: "Esporte e Cultura", texto: "Movimento para crescer com saúde.", itens: ["Natação", "Futsal", "Judô", "Vôlei", "Handebol", "Badminton", "Dança", "Xadrez"] },
    nota: "Atividades divulgadas pela escola. A oferta pode variar conforme a etapa.",
  },
  galeria: {
    titulo: "A escola em ação",
    texto: "Quadros reservados para fotos reais, com a autorização das famílias.",
    itens: ["Sala de aula", "Ritmo e palco", "Mão na massa", "Jogo coletivo"],
  },
  acesso: {
    titulo: "Fale direto com o setor certo",
    texto: "Os atalhos da página de links da escola, organizados em um painel. Nesta demonstração, eles são apenas visuais.",
    itens: [
      { icone: "secretaria", nome: "Secretaria" },
      { icone: "direcao", nome: "Direção" },
      { icone: "financeiro", nome: "Financeiro" },
      { icone: "cantina", nome: "Cantina" },
      { icone: "uniforme", nome: "Uniformes e Papelaria" },
      { icone: "equipe", nome: "Coordenação", texto: "Fundamental II e Ensino Médio" },
      { icone: "equipe", nome: "Coordenação", texto: "Educação Infantil e Fundamental I" },
      { icone: "apoio", nome: "Auxiliar de Coordenação", texto: "Ensino Fundamental II e Ensino Médio" },
      { icone: "apoio", nome: "Integral e Auxiliar de Coordenação", texto: "Educação Infantil e Fundamental I" },
    ],
  },
  contato_final: {
    titulo: "Falta só a sua *conexão*",
    texto: "Converse com a escola e tire suas dúvidas sobre as matrículas 2027.",
  },
  credito: { nome: "João Manoel", url: "https://www.instagram.com/joaomanoelcg/" },
};

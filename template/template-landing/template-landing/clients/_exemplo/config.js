// Cliente FICTÍCIO, só para mostrar o que dá para mudar. Copie esta pasta para começar um cliente novo.
// Depois de editar: node build.mjs _exemplo
// Este arquivo vai junto com o site publicado: não coloque senhas nem anotações internas.
window.SITE_CONFIG = {
  nome: "Ateliê Exemplo",
  slogan: "Cerâmica feita com as mãos",
  url: "",
  logo: { arquivo: "assets/images/logo.png", alt: "Ateliê Exemplo" },
  favicon: "assets/icons/favicon.svg",

  seo: {
    titulo: "Ateliê Exemplo | Aulas de cerâmica",
    descricao: "Página de demonstração do template.",
    imagemSocial: "assets/images/social.jpg",
  },

  tema: {
    cores: {
      primaria: "#b4573a", primariaEscura: "#8c3d25", primariaClara: "#f7ebe4",
      secundaria: "#2f6b57", secundariaEscura: "#1f4a3c", secundariaClara: "#e6f0eb",
      apoio: "#c99b62", titulos: "#24352f", texto: "#4d5a55", fundo: "#ffffff",
    },
    fontes: { titulo: { nome: "Georgia", reserva: "serif" } }, // sem "arquivo" = fonte do sistema
  },

  contato: { whatsapp: "5500000000000", telefoneExibido: "(00) 00000-0000" },
  redes: [],
  endereco: { rua: "Rua de Exemplo, 100", cidade: "Cidade Exemplo", estado: "Estado", uf: "UF", mapa: "" },

  horario: {
    textoDias: "Terça a sábado",
    textoHoras: "das 09h às 12h e das 14h às 18h",
    dias: [2, 3, 4, 5, 6],
    periodos: [["09:00", "12:00"], ["14:00", "18:00"]],
    fuso: "America/Sao_Paulo",
    erroDia: "Atendemos de terça a sábado. Escolha outro dia.",
    erroHora: "Escolha um horário das 09h às 12h ou das 14h às 18h.",
  },

  listas: {
    aulas: [{ titulo: "Modelagem" }, { titulo: "Torno" }, { titulo: "Esmaltação" }],
  },

  secoes: [
    {
      tipo: "hero", id: "inicio",
      titulo: ["Mãos no barro.", "Sem pressa."],
      texto: "Texto de apresentação do negócio, em duas ou três frases.",
      botoes: [{ texto: "Reservar uma aula", fluxo: "reserva" }, { texto: "Ver o ateliê", secao: "galeria" }],
      foto: { arquivo: "assets/images/principal.jpg", alt: "Imagem de exemplo" },
    },
    {
      tipo: "pilares", id: "como", menu: "Como funciona", ativo: false, // desativada de propósito
      titulo: "Como funciona", itens: [],
    },
    {
      tipo: "galeria", id: "galeria", menu: "Galeria",
      titulo: "O ateliê",
      fotos: [
        { arquivo: "assets/images/foto-1.jpg", alt: "Imagem de exemplo", legenda: "Peças" },
        { arquivo: "assets/images/foto-2.jpg", alt: "Imagem de exemplo", legenda: "Espaço" },
        { arquivo: "assets/images/foto-3.jpg", alt: "Imagem de exemplo", legenda: "Aulas" },
      ],
    },
    {
      tipo: "chamada", id: "contato", menu: "Contato", menuDestaque: true,
      titulo: "Venha criar com a gente",
      texto: "Convite final para o visitante entrar em contato.",
      botoes: [{ texto: "Reservar uma aula", fluxo: "reserva" }],
    },
  ],

  barraContato: {
    botao: "FALE CONOSCO",
    opcoes: [
      { icone: "calendar", titulo: "Reservar uma aula", detalhe: "Escolha dia e horário", fluxo: "reserva" },
      { icone: "chat", titulo: "Conversar", detalhe: "Abre no WhatsApp" },
    ],
  },

  etapas: {
    nome: { tipo: "texto", pergunta: "Como você se chama?", rotulo: "Seu nome", autocomplete: "name", erro: "Escreva seu nome para continuar.", resumo: "Nome" },
    aula: { tipo: "opcoes", lista: "aulas", pergunta: "Qual aula?", erro: "Escolha uma aula.", resumo: "Aula" },
    quando: { tipo: "dataHora", pergunta: "Quando?", rotuloData: "Data desejada", rotuloHora: "Horário desejado", ajuda: "De terça a sábado.", resumoData: "Data", resumoHora: "Horário" },
  },
  fluxos: {
    reserva: {
      titulo: "Reservar uma aula",
      etapas: ["nome", "aula", "quando"],
      aviso: "A reserva só vale depois da nossa confirmação.",
      mensagem: "Olá! Sou {nome} e quero reservar: {aula}, em {date}, às {time}.",
    },
  },
  credito: { nome: "João Manoel", url: "https://www.instagram.com/joaomanoelcg/" },
};

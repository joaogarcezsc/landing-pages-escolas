// Atendimento personalizado: escolha do assunto, perguntas em etapas, conferência e mensagem para o WhatsApp.
// Mesma lógica do modelo-base (fluxos e etapas), com aparência definida no style.css de cada cliente.
import { attr, t } from "../helpers.mjs";
import { WHATSAPP_ICON } from "../icons.mjs";

/** Fluxos padrão. Cada escola informa etapas de ensino, assuntos e textos; ou fornece "fluxos" e "passos" completos. */
export function dadosAtendimento(site) {
  const a = site.atendimento;
  if (a.fluxos) return { horario: site.horario, ...a };
  const nome = site.nome;
  const passos = {
    nome: { pergunta: "Como podemos chamar você?", campos: [
      { id: "nome", tipo: "texto", rotulo: "Seu nome", autocomplete: "name", minimo: 2, erro: "Escreva seu nome para continuar.", resumo: "Responsável" }] },
    aluno: { pergunta: "Para quem é a vaga?", campos: [
      { id: "etapa", tipo: "opcoes", rotulo: "Etapa de ensino", opcoes: [...a.etapas.map((titulo) => ({ titulo })), { titulo: "Quero orientação", valor: "Gostaria de orientação" }], erro: "Escolha uma opção para continuar.", resumo: "Etapa" },
      { id: "idade", tipo: "texto", rotulo: "Idade do aluno", opcional: true, maximo: 30, exemplo: "Ex.: 4 anos", resumo: "Idade" }] },
    quando: { pergunta: "Quando seria melhor visitar?", ajuda: "É uma preferência: a escola confirma o dia e o horário na conversa.", campos: [
      { id: "data", tipo: "data", rotulo: "Dia de preferência", resumo: "Dia" },
      { id: "periodo", tipo: "opcoes", colunas: 3, rotulo: "Período", opcoes: [{ titulo: "Manhã" }, { titulo: "Tarde" }, { titulo: "Tanto faz" }], erro: "Escolha um período.", resumo: "Período" }] },
    interesse: { pergunta: a.interesse.pergunta, ajuda: a.interesse.ajuda, campos: [
      { id: "interesse", tipo: "opcoes", rotulo: a.interesse.rotulo, opcoes: a.interesse.opcoes.map((titulo) => ({ titulo })), erro: "Escolha uma opção para continuar.", resumo: a.interesse.rotulo },
      { id: "duvida", tipo: "textoLongo", rotulo: "Quer contar mais alguma coisa?", opcional: true, resumo: "Observação" }] },
    assunto: { pergunta: "Sobre o que vamos falar?", campos: [
      { id: "assunto", tipo: "opcoes", colunas: 2, rotulo: "Assunto", opcoes: a.assuntos.map((titulo) => ({ titulo })), erro: "Escolha um assunto.", resumo: "Assunto" },
      { id: "pergunta", tipo: "textoLongo", rotulo: "Sua mensagem", minimo: 5, erro: "Escreva sua mensagem para a escola.", resumo: "Mensagem" }] },
  };
  const fluxos = {
    visita: { icone: "calendario", titulo: "Agendar uma visita", detalhe: "Escolha o dia e o período", passos: ["nome", "aluno", "quando"],
      aviso: "A visita só fica marcada depois que a escola confirmar.",
      mensagem: [`Olá! Meu nome é {nome} e gostaria de agendar uma visita ao ${nome}.`, "", "Etapa: {etapa}", "Idade do aluno: {idade}", "Dia de preferência: {data}", "Período: {periodo}", "", "Podem confirmar a disponibilidade?"] },
    matricula: { icone: "capelo", titulo: "Consultar matrículas", detalhe: a.detalheMatricula || "Vagas por etapa de ensino", passos: ["nome", "aluno", "interesse"],
      aviso: "A escola informa vagas e condições na conversa.",
      mensagem: [`Olá! Meu nome é {nome} e gostaria de informações sobre matrícula no ${nome}.`, "", "Etapa: {etapa}", "Idade do aluno: {idade}", `${a.interesse.rotulo}: {interesse}`, "Observação: {duvida}"] },
    duvida: { icone: "balao", titulo: "Falar com um setor", detalhe: "Sua mensagem chega com o assunto certo", passos: ["nome", "assunto"],
      aviso: "A escola responde pelo WhatsApp.",
      mensagem: [`Olá! Meu nome é {nome} e gostaria de falar com o ${nome}.`, "", "Assunto: {assunto}", "{pergunta}"] },
  };
  return { ...a, passos, fluxos };
}

const erro = (c) => `<p class="atd__erro" id="erro-${c.id}" role="alert"></p>`;
function campo(c) {
  const id = attr(c.id), rot = `${t(c.rotulo)}${c.opcional ? " <i>(opcional)</i>" : ""}`, desc = `aria-describedby="erro-${id}"`;
  if (c.tipo === "opcoes") return `<div class="atd__campo" role="radiogroup" aria-labelledby="rot-${id}" ${desc}><p class="atd__rot" id="rot-${id}">${rot}</p><div class="atd__ops col${c.colunas || 1}">${c.opcoes.map((o) =>
    `<label class="atd__op"><input type="radio" name="${id}" value="${attr(o.valor || o.titulo)}" data-titulo="${attr(o.titulo)}"><span><b>${t(o.titulo)}</b>${o.detalhe ? `<small>${t(o.detalhe)}</small>` : ""}</span></label>`).join("")}</div>${erro(c)}</div>`;
  const comum = `name="${id}" ${desc}${c.opcional ? "" : " required"}`;
  const entrada = {
    texto: `<input type="text" ${comum} maxlength="${c.maximo || 80}" autocomplete="${attr(c.autocomplete || "off")}"${c.exemplo ? ` placeholder="${attr(c.exemplo)}"` : ""}>`,
    data: `<input type="date" ${comum}>`,
    hora: `<input type="time" ${comum}${c.min ? ` min="${c.min}" max="${c.max}"` : ""}>`,
    textoLongo: `<textarea ${comum} rows="3" maxlength="${c.maximo || 500}"></textarea>`,
  }[c.tipo];
  if (!entrada) throw new Error(`Tipo de campo desconhecido: "${c.tipo}"`);
  return `<div class="atd__campo"><label><span class="atd__rot">${rot}</span>${entrada}</label>${erro(c)}</div>`;
}

/** Botão que inicia o atendimento. fluxo = visita, matricula, duvida ou vazio (menu de assuntos). */
export function atender(site, texto, cls = "btn", fluxo = "", icone = "") {
  const miolo = `${icone}<span>${t(texto)}</span>`;
  // com número confirmado, o link continua útil mesmo sem JavaScript
  return site.contato.whatsapp
    ? `<a class="${cls}" href="https://wa.me/${attr(site.contato.whatsapp)}" target="_blank" rel="noopener" data-atd="${fluxo}">${miolo}</a>`
    : `<button class="${cls}" type="button" data-atd="${fluxo}" aria-haspopup="dialog">${miolo}</button>`;
}

export function janelaAtendimento(site, ico, arte = "") {
  const d = dadosAtendimento(site);
  for (const [id, f] of Object.entries(d.fluxos)) for (const p of f.passos || []) if (!d.passos[p]) throw new Error(`Atendimento: o fluxo "${id}" usa o passo "${p}", que não existe`);
  const dados = {
    numero: site.contato.whatsapp, horario: d.horario,
    fluxos: Object.fromEntries(Object.entries(d.fluxos).filter(([, f]) => f.passos).map(([k, f]) => [k, { titulo: f.titulo, passos: f.passos, aviso: f.aviso, mensagem: f.mensagem }])),
    passos: Object.fromEntries(Object.entries(d.passos).map(([k, p]) => [k, p.campos.map(({ id, tipo, opcional, minimo, erro, resumo, formato }) => ({ id, tipo, opcional, minimo, erro, resumo, formato }))])),
  };
  return `<dialog class="atd" aria-labelledby="atd-t">
  <div class="atd__c">
    <aside class="atd__lado"><div class="atd__arte" aria-hidden="true">${arte}</div><p class="atd__nome" id="atd-t"></p><ol class="atd__prog" aria-hidden="true"></ol><p class="atd__cont" aria-live="polite"></p></aside>
    <form class="atd__f" novalidate>
      <button type="button" class="atd__x" data-fechar aria-label="Fechar atendimento">&times;</button>
      <div class="atd__corpo">
        <fieldset data-passo="menu"><legend tabindex="-1">${t(d.saudacao)}</legend><p class="atd__ajuda">${t(d.convite)}</p>
          <div class="atd__menu">${Object.entries(d.fluxos).map(([k, f]) => {
            const miolo = `${ico(f.icone)}<span><b>${t(f.titulo)}</b><small>${t(f.detalhe)}</small></span>`;
            return f.passos ? `<button type="button" data-fluxo="${k}">${miolo}</button>` : `<a href="https://wa.me/${attr(site.contato.whatsapp)}" target="_blank" rel="noopener">${miolo}</a>`; // sem passos = conversa direta
          }).join("")}</div></fieldset>
        ${Object.entries(d.passos).map(([k, p]) => `<fieldset data-passo="${k}" hidden><legend tabindex="-1">${t(p.pergunta)}</legend>${p.ajuda ? `<p class="atd__ajuda">${t(p.ajuda)}</p>` : ""}${p.campos.map(campo).join("")}</fieldset>`).join("\n        ")}
        <fieldset data-passo="resumo" hidden><legend tabindex="-1">Tudo certo? Confira antes de enviar</legend>
          <dl class="atd__res"></dl>
          <p class="atd__rot">Mensagem que a escola vai receber</p><p class="atd__msg"></p>
          <p class="atd__ajuda atd__aviso"></p>${site.contato.whatsapp ? "" : `<p class="atd__pend"><b>Demonstração:</b> o WhatsApp oficial da escola ainda não foi conectado, por isso nada é enviado. Com o número confirmado, o botão abre a conversa com esta mensagem pronta.</p>`}</fieldset>
      </div>
      <div class="atd__pe">
        <button type="button" class="atd__b volta" data-volta>Voltar</button>
        <button type="submit" class="atd__b segue" data-segue>Continuar</button>
        ${site.contato.whatsapp ? `<a class="atd__b envia" data-envia target="_blank" rel="noopener">${WHATSAPP_ICON}<span>Continuar pelo WhatsApp</span></a>` : `<button type="button" class="atd__b envia" data-copia><span aria-live="polite">Copiar mensagem</span></button>`}
      </div>
    </form>
  </div>
</dialog>
<script type="application/json" id="atd-dados">${JSON.stringify(dados).replace(/</g, "\\u003c")}</script>`;
}

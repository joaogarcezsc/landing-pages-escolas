// Partes presentes em toda página: <head>, cabeçalho, rodapé, barra de contato e janela dos formulários.
import { t, attr, list, external, whatsappUrl } from "./helpers.mjs";
import { icon, WHATSAPP_ICON } from "./icons.mjs";

export function documentHead(ctx) {
  const { site } = ctx;
  const { seo, contato, endereco, horario, tema } = site;
  const base = site.url ? site.url.replace(/\/?$/, "/") : "";
  const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const schema = {
    "@context": "https://schema.org",
    "@type": seo.tipos || "LocalBusiness",
    name: site.nome,
    slogan: site.slogan,
    telephone: contato.telefoneExibido,
    ...(endereco && { address: { "@type": "PostalAddress", streetAddress: endereco.rua, addressLocality: endereco.cidade, addressRegion: endereco.uf, addressCountry: "BR" } }),
    ...(horario && { openingHours: horario.periodos.map(([a, b]) => {
      const d = horario.dias;
      const consecutive = d.every((v, i) => i === 0 || v === d[i - 1] + 1);
      const label = consecutive && d.length > 1 ? `${days[d[0]]}-${days[d.at(-1)]}` : d.map((v) => days[v]).join(",");
      return `${label} ${a}-${b}`;
    }) }),
  };
  const fonts = [tema.fontes?.titulo, tema.fontes?.texto].filter((f) => f?.arquivo);
  const hero = ctx.sections.find((s) => s.tipo === "hero");
  return `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${t(seo.titulo)}</title>
  <meta name="description" content="${attr(seo.descricao)}">
  <meta name="theme-color" content="${attr(tema.cores.fundo)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${attr(site.nome)}">
  <meta property="og:title" content="${attr(seo.tituloSocial || seo.titulo)}">
  <meta property="og:description" content="${attr(seo.descricaoSocial || seo.descricao)}">
  <meta property="og:image" content="${attr(base + seo.imagemSocial)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  ${base ? `<meta property="og:url" content="${attr(base)}">\n  <link rel="canonical" href="${attr(base)}">` : ""}
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${attr(site.favicon)}">
  ${list(fonts, (f) => `<link rel="preload" href="assets/fonts/${attr(f.arquivo)}" as="font" type="font/woff2" crossorigin>`)}
  ${hero ? `<link rel="preload" href="${attr(hero.foto.arquivo)}" as="image">` : ""}
  <link rel="stylesheet" href="css/style.css">
  <script src="js/config.js" defer></script>
  <script src="js/modules/navigation.js" defer></script>
  <script src="js/modules/contact-menu.js" defer></script>
  <script src="js/modules/validation.js" defer></script>
  <script src="js/modules/whatsapp.js" defer></script>
  <script src="js/modules/forms.js" defer></script>
  <script src="js/main.js" defer></script>
  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>
</head>`;
}

export function header(ctx) {
  const { site, sections } = ctx;
  return `<header class="top" id="topo">
  <div class="wrap top__row">
    <a class="top__logo" href="#${attr(sections[0].id)}">${ctx.logo(site.logo.alt)}</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><span class="sr">Menu</span></button>
    <nav class="nav" id="nav" aria-label="Seções">
      ${list(sections.filter((s) => s.menu), (s) => `<a ${s.menuDestaque ? 'class="nav__cta" ' : ""}href="#${attr(s.id)}">${t(s.menu)}</a>`)}
    </nav>
  </div>
</header>`;
}

export function footer(ctx) {
  const { site } = ctx;
  const { endereco, horario, contato, credito, redes = [] } = site;
  return `<footer class="foot">
  <div class="wrap foot__grid">
    <div>${ctx.logo(`Logomarca ${site.nome}`, true)}<p class="foot__name">${t(site.nome)}</p></div>
    ${endereco ? `<address>${t(endereco.rua)}<br>${t(endereco.cidade)} – ${t(endereco.uf)}${endereco.mapa ? `<br><a ${external(endereco.mapa)}>Ver no Google Maps</a>` : ""}</address>` : ""}
    <p>WhatsApp<br><a ${external(whatsappUrl(site))}>${t(contato.telefoneExibido)}</a>${list(redes, (r) => `<br><a ${external(r.url)}>${t(r.nome)}</a>`)}</p>
    ${horario ? `<p>${t(horario.textoDias)}<br>${t(horario.textoHoras)}</p>` : ""}
  </div>
  ${credito ? `<p class="wrap credit">Desenvolvido por <a ${external(credito.url)}>${t(credito.nome)}</a></p>` : ""}
</footer>`;
}

export function contactDock(ctx) {
  const { site } = ctx;
  const c = site.barraContato;
  if (!c || c.ativo === false) return "";
  const options = c.opcoes.filter((o) => !o.fluxo || site.fluxos?.[o.fluxo]);
  const content = (o) => `${icon(o.icone)}<span><b>${t(o.titulo)}</b><small>${t(o.detalhe)}</small></span>`;
  return `<div class="dock">
  ${c.aviso ? `<p class="dock__hint">${t(c.aviso)}</p>` : ""}
  <div class="contact">
    <div class="contact__menu" id="contact-menu" hidden>
      ${list(options, (o) => o.fluxo
        ? `<button type="button" data-flow="${attr(o.fluxo)}">${content(o)}</button>`
        : `<a ${external(o.url || whatsappUrl(site))}>${content(o)}</a>`)}
    </div>
    <a class="contact__btn" ${external(whatsappUrl(site))} data-contact>${WHATSAPP_ICON}<span>${t(c.botao)}</span></a>
  </div>
</div>`;
}

function field(site, step) {
  const legend = `<legend tabindex="-1">${t(step.pergunta)}</legend>`;
  const id = attr(step.id);
  let body;
  if (step.tipo === "texto") {
    body = `\n        <label class="field">${t(step.rotulo)}<input type="text" name="${id}" autocomplete="${attr(step.autocomplete || "off")}" maxlength="${step.maximo || 80}"></label>`;
  } else if (step.tipo === "opcoes") {
    const options = list(site.listas[step.lista], (o) =>
      `<label class="opt"><input type="radio" name="${id}" value="${attr(o.valor || o.titulo)}" data-tag="${attr(o.titulo)}"><span><b>${t(o.titulo)}</b>${step.mostrarDetalhe ? `<small>${t(o.valor)}</small>` : ""}</span></label>`);
    body = `<div class="opts${step.colunas === 2 ? " opts--two" : ""}">${options}</div>`;
  } else if (step.tipo === "dataHora") {
    const periods = site.horario.periodos;
    body = `\n        <label class="field">${t(step.rotuloData)}<input type="date" name="date"></label>
        <label class="field">${t(step.rotuloHora)}<input type="time" name="time" min="${periods[0][0]}" max="${periods.at(-1)[1]}"></label>
        <p class="help">${t(step.ajuda)}</p>`;
  } else if (step.tipo === "textoLongo") {
    body = `\n        <label class="field">${t(step.rotulo)}<textarea name="${id}" rows="4" maxlength="${step.maximo || 500}"></textarea></label>`;
  } else {
    throw new Error(`Tipo de etapa desconhecido: "${step.tipo}"`);
  }
  return `<fieldset data-step="${id}">${legend}${body}</fieldset>`;
}

export function flowDialog({ site }) {
  const flows = Object.values(site.fluxos || {});
  if (!flows.length) return "";
  // etapas com o mesmo id são compartilhadas entre formulários
  const steps = new Map(flows.flatMap((f) => f.etapas).map((id) => [id, { id, ...site.etapas[id] }]));
  return `<dialog class="flow" aria-labelledby="flow-title">
  <form novalidate>
    <div class="flow__head">
      <div><h2 id="flow-title"></h2><p class="flow__count" aria-live="polite"></p></div>
      <button type="button" class="flow__close" aria-label="Fechar">&times;</button>
    </div>
    <div class="flow__bar" aria-hidden="true"><i></i></div>
    <div class="flow__body">
      ${list([...steps.values()], (step) => field(site, step))}
      <fieldset data-step="summary"><legend tabindex="-1">Confira antes de enviar</legend><dl class="summary"></dl><p class="help flow__disclaimer"></p></fieldset>
      <p class="error" role="alert"></p>
    </div>
    <div class="flow__foot">
      <button type="button" class="btn btn--ghost" data-back>Voltar</button>
      <button type="submit" class="btn btn--primary" data-next>Continuar</button>
      <a class="btn btn--wa" data-send target="_blank" rel="noopener">${WHATSAPP_ICON} Continuar pelo WhatsApp</a>
    </div>
  </form>
</dialog>`;
}

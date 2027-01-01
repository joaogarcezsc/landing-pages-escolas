// Peças comuns das páginas sob medida (clientes que têm pagina.mjs).
// Aqui fica só o que é funcional; a aparência de cada escola está em clients/<cliente>/.
import { attr, t } from "../helpers.mjs";
import { WHATSAPP_ICON } from "../icons.mjs";
import { atender, janelaAtendimento } from "./atendimento.mjs";

export { attr, t, WHATSAPP_ICON, atender };
export const AVISO = "Demonstração conceitual — proposta independente, não oficial.";

const TRACOS = {
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  livro: '<path d="M12 6.5C10 5 7 4.600 3 5.500v13c4-.9 7-.5 9 1 2-1.500 5-1.900 9-1v-13c-4-.9-7-.5-9 1zM12 6.500v13"/>',
  capelo: '<path d="M12 5 2 9.500 12 14l10-4.500L12 5zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500M22 9.500V15"/>',
  coracao: '<path d="M12 20S3.500 15 3.500 9.200A4.700 4.700 0 0 1 12 6.500a4.700 4.700 0 0 1 8.500 2.700C20.500 15 12 20 12 20z"/>',
  maos: '<path d="m11 17 2 2a1.400 1.400 0 0 0 2-2M14 14l2.500 2.500a1.400 1.400 0 0 0 2-2L14.700 10.700a2 2 0 0 0-2.800 0l-.9.9a1.400 1.400 0 0 1-2-2l2.800-2.800a4 4 0 0 1 4.700-.7l.5.300a2 2 0 0 0 1.400.2L21 6.200M21 5v10h-2M3 5.500v9h2l4.500 4.300a1.400 1.400 0 0 0 2-2M3 6.500h7"/>',
  mente: '<path d="M9.500 21v-3H7.800A2.300 2.300 0 0 1 5.500 15.700V13L4 12.300l1.600-3A7 7 0 1 1 17 15.500V21"/><path d="M12 12.500S9 11 9 9a1.600 1.600 0 0 1 3-.8A1.600 1.600 0 0 1 15 9c0 2-3 3.500-3 3.500z"/>',
  secretaria: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M1.500 20h21M9.500 20l.7-4M14.500 20l-.7-4"/><circle cx="12" cy="8.600" r="1.600"/><path d="M8.800 13.300a3.300 3.300 0 0 1 6.400 0"/>',
  financeiro: '<rect x="2.500" y="6" width="19" height="13" rx="2.500"/><path d="M2.500 10.500h19M6.500 15h4M16 15h1.500"/>',
  cantina: '<path d="M7 3v7a2.500 2.500 0 0 1-5 0V3M4.500 3v18M14 14h6.500M20.500 21V3c-3.500.8-6.500 4-6.500 11"/>',
  direcao: '<path d="M12 3v3M4 6h16v12H4zM8 21l1-3M16 21l-1-3"/><circle cx="12" cy="10.500" r="1.800"/><path d="M8.500 15.500a3.600 3.600 0 0 1 7 0"/>',
  equipe: '<circle cx="12" cy="7.500" r="3"/><path d="M6.500 20v-2a5.500 5.500 0 0 1 11 0v2"/><circle cx="4.800" cy="10" r="2"/><circle cx="19.200" cy="10" r="2"/><path d="M1.500 18a3.500 3.500 0 0 1 4-3.400M22.500 18a3.500 3.500 0 0 0-4-3.400"/>',
  apoio: '<circle cx="9" cy="7" r="2.600"/><circle cx="16.500" cy="9" r="2"/><path d="M3.500 18.500v-1.300a5.500 5.500 0 0 1 9.700-3.500M12.500 18.500v-.7a4 4 0 0 1 8 0v.7M2 21.500h20"/>',
  uniforme: '<path d="M8.500 3 2.500 6l1.700 5 2.800-.8V21h10V10.200l2.800.8 1.700-5-6-3a3.500 3.500 0 0 1-7 0z"/>',
  lista: '<rect x="4.500" y="4" width="15" height="17" rx="2.500"/><path d="M9 2.500h6v3H9zM8.500 11l1.200 1.200L12 10M8.500 16l1.200 1.200L12 15M14.500 11.500h2M14.500 16.500h2"/>',
  catalogo: '<path d="M4 10v10h16V10M2.500 9 5 4h14l2.500 5a3 3 0 0 1-4.700 1.200 3.300 3.300 0 0 1-4.800 0 3.300 3.300 0 0 1-4.800 0A3 3 0 0 1 2.500 9zM10 20v-5h4v5"/>',
  pin: '<path d="M12 21.500s-7-6.300-7-12a7 7 0 0 1 14 0c0 5.700-7 12-7 12z"/><circle cx="12" cy="9.500" r="2.500"/>',
  maleta: '<rect x="2.500" y="7.500" width="19" height="12.500" rx="2.500"/><path d="M8.500 7.500V5.800A1.800 1.800 0 0 1 10.300 4h3.400a1.800 1.800 0 0 1 1.800 1.800v1.700M2.500 13h19M12 11.800v2.600"/>',
  relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l3.800 2.300"/>',
  musica: '<path d="M9 18V5.500l11-2V16"/><circle cx="6.300" cy="18" r="2.700"/><circle cx="17.300" cy="16" r="2.700"/>',
  robo: '<rect x="4.500" y="8" width="15" height="11" rx="3"/><path d="M12 8V4.500M2 12v3.500M22 12v3.500M9.500 16h5"/><circle cx="12" cy="3.300" r="1.200"/><circle cx="9" cy="12.500" r=".8"/><circle cx="15" cy="12.500" r=".8"/>',
  bola: '<circle cx="12" cy="12" r="9"/><path d="m12 8 3.800 2.800-1.500 4.400H9.700l-1.500-4.400zM12 8V3M15.800 10.800l4.800-1.500M14.300 15.200l3 4M9.700 15.200l-3 4M8.200 10.800 3.400 9.300"/>',
  calendario: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8.500 15l2.300 2.300L15.500 13"/>',
  balao: '<path d="M20.500 11.500a8 8 0 0 1-11.700 7.100L4 20l1.400-4.600A8 8 0 1 1 20.500 11.500z"/><path d="M9 10.200h7M9 13.400h4.500"/>',
  foto: '<path d="M4 7.500h3.500L9 5h6l1.500 2.500H20A1.500 1.500 0 0 1 21.500 9v9a1.500 1.500 0 0 1-1.500 1.500H4A1.500 1.500 0 0 1 2.500 18V9A1.500 1.500 0 0 1 4 7.500z"/><circle cx="12" cy="13" r="3.600"/>',
};

export const ico = (nome, cls = "") => {
  if (!TRACOS[nome]) throw new Error(`Ícone desconhecido: "${nome}". Disponíveis: ${Object.keys(TRACOS).join(", ")}`);
  return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${TRACOS[nome]}</svg>`;
};

/** Divide um título em palavras animáveis. *palavra* vira destaque; "|" quebra a linha. */
export function titulo(texto) {
  let i = 0;
  return texto.split("|").map((linha) => linha.trim().split(/\s+/).map((p) => {
    const m = /^\*(.+)\*(.*)$/.exec(p);
    const miolo = m ? `<em>${t(m[1])}</em>${t(m[2])}` : t(p);
    return `<span class="w"><span style="--i:${i++}">${miolo}</span></span>`;
  }).join(" ")).join("<br>");
}

/** Parágrafo cujas palavras acendem conforme a rolagem. */
export function luz(texto) {
  const ps = texto.split(/\s+/);
  return ps.map((p, i) => `<span style="--i:${i}">${t(p)}</span>`).join(" ").replace(/^/, `<span class="luz" data-prog style="--n:${ps.length}">`) + "</span>";
}

export function cabecalho(site, itens, cta) {
  return `${site.oficial ? "" : `<p class="aviso">${AVISO}</p>\n`}<header class="topo">
  <div class="topo__l">
    <a class="marca" href="#inicio"><img src="${attr(site.logo.arquivo)}" alt="${attr(site.logo.alt)}" width="${site.logo.w}" height="${site.logo.h}">${site.logo.texto ? `<span>${t(site.logo.texto)}</span>` : ""}</a>
    <nav class="menu" id="menu" aria-label="Principal">${itens.map(([id, r]) => `<a href="#${id}">${t(r)}</a>`).join("")}</nav>
    ${cta}
    <button class="hamb" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
  </div>
</header>`;
}

/** Dados estruturados (schema.org) de um site oficial. */
function esquema(site, base) {
  const dias = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], { dias: d, periodos } = site.horario;
  return {
    "@context": "https://schema.org", "@type": site.seo.tipos, name: site.nome, slogan: site.slogan, telephone: site.contato.telefoneExibido,
    address: { "@type": "PostalAddress", streetAddress: site.endereco.rua, addressLocality: site.endereco.cidade, addressRegion: site.endereco.uf, addressCountry: "BR" },
    openingHours: periodos.map(([a, b]) => `${dias[d[0]]}-${dias[d.at(-1)]} ${a}-${b}`),
    ...(base ? { url: base, logo: base + site.logo.arquivo, image: base + site.seo.imagemSocial } : {}),
  };
}

export function documento(site, { corpo, cliente, arteAtendimento = "" }) {
  const base = site.url ? site.url.replace(/\/?$/, "/") : "";
  return `<!DOCTYPE html>
<!-- Arquivo gerado por build.mjs. Não edite aqui: altere clients/${cliente}/ -->
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${t(site.seo.titulo)}</title>
  <meta name="description" content="${attr(site.seo.descricao)}">
${site.oficial ? "" : `  <meta name="robots" content="noindex, nofollow">\n`}  <meta name="theme-color" content="${attr(site.corTema)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:site_name" content="${attr(site.nome)}">
  <meta property="og:title" content="${attr(site.seo.tituloSocial || site.seo.titulo)}">
  <meta property="og:description" content="${attr(site.seo.descricaoSocial || site.seo.descricao)}">
  <meta property="og:image" content="${attr(base + site.seo.imagemSocial)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  ${base ? `<meta property="og:url" content="${attr(base)}">\n  <link rel="canonical" href="${attr(base)}">` : ""}
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${attr(site.favicon)}">
  ${site.fontes.map((f) => `<link rel="preload" href="assets/fonts/${attr(f)}" as="font" type="font/woff2" crossorigin>`).join("\n  ")}
${(site.precarregar || []).map((f) => `  <link rel="preload" href="${attr(f)}" as="image">\n`).join("")}  <link rel="stylesheet" href="css/style.css">
${site.oficial ? `  <script type="application/ld+json">${JSON.stringify(esquema(site, base)).replace(/</g, "\\u003c")}</script>\n` : ""}  <script>document.documentElement.className="js";setTimeout(function(){if(!window.LP_OK)document.documentElement.className=""},4000)</script>
  <script src="js/demo.js" defer></script>
  <script src="js/atendimento.js" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
${corpo}
${janelaAtendimento(site, ico, arteAtendimento)}
</body>
</html>
`;
}

export const creditos = (site) => `<div class="cred"><p>${AVISO} As artes são ilustrativas e nenhuma informação aqui substitui os canais da escola.</p>${site.credito ? `<p>Proposta desenvolvida por <a href="${attr(site.credito.url)}" target="_blank" rel="noopener">${t(site.credito.nome)}</a></p>` : ""}</div>`;

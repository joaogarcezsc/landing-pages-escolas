// Funções pequenas usadas por todas as seções.

/** Escapa texto do config para HTML. "\n" vira quebra de linha. */
export const t = (value = "") => attr(value).replace(/\n/g, "<br>");

/** Escapa um valor para uso dentro de atributo. */
export const attr = (value = "") =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const list = (items, render) => (items || []).map(render).join("\n");

export const external = (url) => `href="${attr(url)}" target="_blank" rel="noopener"`;

export const whatsappUrl = (site) => `https://wa.me/${site.contato.whatsapp}`;

/** "07:00" -> "07h", "07:30" -> "07h30" */
export const hourLabel = (time) => time.replace(":00", "h").replace(":", "h");

/**
 * Botão ou link de ação. Some sozinho se apontar para um formulário
 * ou uma seção que não existe (ou está desativada).
 */
export function action(ctx, a, className) {
  if (!a) return "";
  if (a.fluxo) {
    if (!ctx.site.fluxos?.[a.fluxo]) return "";
    return `<button class="${className}" type="button" data-flow="${attr(a.fluxo)}">${t(a.texto)}</button>`;
  }
  if (a.secao) {
    if (!ctx.sections.some((s) => s.id === a.secao)) return "";
    return `<a class="${className}" href="#${attr(a.secao)}">${t(a.texto)}</a>`;
  }
  return `<a class="${className}" ${external(a.url)}>${t(a.texto)}</a>`;
}

export const head = (section) => `<header class="head">
      <h2>${t(section.titulo)}</h2>
      ${section.texto ? `<p>${t(section.texto)}</p>` : ""}
    </header>`;

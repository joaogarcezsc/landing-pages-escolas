// "Oferta": três blocos opcionais -> destaque (com foto), trilha (etapas) e modalidades.
import { t, attr, list, head, action } from "../helpers.mjs";

const feature = (ctx, f) => `<article class="nursery">
      <div class="nursery__photo">${ctx.image(f.foto, { sizes: "(min-width: 900px) 460px, 100vw" })}</div>
      <div class="nursery__text">
        <h3>${t(f.titulo)}</h3>
        ${f.subtitulo ? `<p class="nursery__age">${t(f.subtitulo)}</p>` : ""}
        <p>${t(f.texto)}</p>
        ${f.nota ? `<p class="nursery__claim">${t(f.nota)}</p>` : ""}
        ${action(ctx, f.botao, "btn btn--primary")}
      </div>
    </article>`;

function path(ctx, stages) {
  const groups = stages.map((stage) => ({ ...stage, itens: ctx.site.listas[stage.lista].filter((i) => i.etapa === stage.etapa) }));
  const cols = groups.map((g) => `${g.itens.length}fr`).join(" ");
  return `<div class="path" style="--path-cols:${cols}">
      ${list(groups, (g) => `<section class="stage stage--${attr(g.cor || "primary")}">
        <h3>${t(g.titulo)}</h3>
        <ol>
          ${list(g.itens, (i) => `<li><b>${t(i.titulo)}</b><span>${t(i.etiqueta)}</span></li>`)}
        </ol>
      </section>`)}
    </div>`;
}

function shifts(ctx, m) {
  const items = ctx.site.listas[m.lista];
  const cols = items.map((i) => (i.destaque ? "1.35fr" : "1fr")).join(" ");
  return `<div class="shifts">
      <div class="shifts__intro">
        <h3>${t(m.titulo)}</h3>
        ${action(ctx, m.botao, "link")}
      </div>
      <ul style="--shift-cols:${cols}">
        ${list(items, (i) => `<li class="${attr(i.periodo || "")}"><b>${t(i.titulo)}</b><p>${t(i.descricao)}</p></li>`)}
      </ul>
    </div>`;
}

export default function offer(ctx, s) {
  return `<section class="offer" id="${attr(s.id)}">
  <div class="wrap">
    ${head(s)}
    ${s.destaque ? feature(ctx, s.destaque) : ""}
    ${s.trilha ? path(ctx, s.trilha) : ""}
    ${s.modalidades ? shifts(ctx, s.modalidades) : ""}
  </div>
</section>`;
}

// "Pilares": de 2 a 4 ideias centrais, cada uma com foto.
import { t, attr, list, head } from "../helpers.mjs";

export default function pillars(ctx, s) {
  return `<section class="teach" id="${attr(s.id)}">
  <div class="wrap">
    ${head(s)}
    <div class="pillars" style="--cols:${s.itens.length}">
      ${list(s.itens, (item) => `<article class="pillar">
        <div class="frame">${ctx.image(item.foto)}</div>
        <h3>${t(item.titulo)}</h3>
        <p>${t(item.texto)}</p>
      </article>`)}
    </div>
  </div>
</section>`;
}

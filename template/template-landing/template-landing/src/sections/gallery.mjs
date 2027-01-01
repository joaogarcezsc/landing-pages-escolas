import { t, attr, list, head } from "../helpers.mjs";

export default function gallery(ctx, s) {
  return `<section class="routine" id="${attr(s.id)}">
  <div class="wrap">
    ${head(s)}
  </div>
  <ul class="gallery" tabindex="0" aria-label="${attr(s.rotulo || "Galeria de fotos, role para o lado")}">
    ${list(s.fotos, (foto) => {
      const { width, height } = ctx.size(foto.arquivo);
      const ratio = foto.proporcao || +(width / height).toFixed(4);
      return `<li style="--r:${ratio}"><figure>${ctx.image(foto)}${foto.legenda ? `<figcaption>${t(foto.legenda)}</figcaption>` : ""}</figure></li>`;
    })}
  </ul>
</section>`;
}

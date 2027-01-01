import { t, attr, list, action } from "../helpers.mjs";

export default function hero(ctx, s) {
  const [primary, secondary] = s.botoes || [];
  return `<section class="hero" id="${attr(s.id)}">
  <div class="wrap hero__grid">
    <h1 class="hero__title">${list(s.titulo, (line) => `<span>${t(line)}</span>`)}</h1>
    <figure class="hero__art">
      <svg class="ribbon" viewBox="0 0 600 700" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0"/><stop offset=".5"/><stop offset="1"/></linearGradient></defs>
        <path class="ribbon__soft" d="M120 20C300-30 640 90 590 320S420 470 520 640C360 760 40 700 30 500S170 330 90 220 20 50 120 20Z"/>
        <path fill="url(#g)" d="M190 25C390-20 575 80 570 250S430 440 505 590C400 720 110 720 60 560S150 360 75 245 60 55 190 25Z"/>
      </svg>
      <div class="hero__photo">${ctx.image(s.foto, { eager: true })}</div>
      ${s.selo ? `<p class="seal">${t(s.selo)}</p>` : ""}
      ${s.nota ? `<figcaption class="note"><strong>${t(s.nota.destaque)}</strong> ${t(s.nota.texto)}</figcaption>` : ""}
    </figure>
    <div class="hero__body">
      <p>${t(s.texto)}</p>
      <div class="actions">
        ${action(ctx, primary, "btn btn--primary")}
        ${action(ctx, secondary, "btn btn--ghost")}
      </div>
      ${s.rodape ? `<p class="hero__meta">${t(s.rodape)}</p>` : ""}
    </div>
  </div>
</section>`;
}

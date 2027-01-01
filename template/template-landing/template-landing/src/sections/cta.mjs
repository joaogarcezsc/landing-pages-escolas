// Chamada final: botões + cartão com endereço, horário e mapa.
import { t, attr, action, external } from "../helpers.mjs";
import { icon } from "../icons.mjs";

export default function cta(ctx, s) {
  const { endereco, horario } = ctx.site;
  const [primary, secondary] = s.botoes || [];
  return `<section class="visit" id="${attr(s.id)}">
  <div class="wrap">
    <div class="visit__panel">
      <div class="visit__lead">
        <h2>${t(s.titulo)}</h2>
        <p>${t(s.texto)}</p>
        <div class="actions">
          ${action(ctx, primary, "btn btn--white")}
          ${action(ctx, secondary, "btn btn--outline")}
        </div>
      </div>
      <div class="visit__info">
        ${endereco ? `<div>${icon("pin")}<p><b>Endereço</b>${t(endereco.rua)}<br>${t(endereco.cidade)}, ${t(endereco.estado)}</p></div>` : ""}
        ${horario ? `<div>${icon("clock")}<p><b>Funcionamento</b>${t(horario.textoDias)}<br>${t(horario.textoHoras)}</p></div>` : ""}
        ${endereco?.mapa ? `<a class="btn btn--white" ${external(endereco.mapa)}>Abrir no Google Maps</a>` : ""}
      </div>
    </div>
  </div>
</section>`;
}

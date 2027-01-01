import { t, ico, titulo, luz, atender, cabecalho, creditos, WHATSAPP_ICON } from "../../src/demo/kit.mjs";
import * as arte from "./arte.mjs";

const ic = (n) => (n === "zap" ? WHATSAPP_ICON : ico(n));
const estrelaSolta = (cls, cor) => `<svg class="solta ${cls}" viewBox="-26 -26 52 52" aria-hidden="true">${arte.estrela(0, 0, 1, cor)}</svg>`;

export const atendimento = `<svg class="in" viewBox="-18 -6 206 176">${arte.constelacao("capelo", { linha: "#8fbf8f" })}</svg>`;

export default (s) => `${cabecalho(s, [["sobre", "A escola"], ["etapas", "Etapas"], ["vozes", "Nosso jeito"], ["galeria", "Álbum"], ["acesso", "Acesso rápido"]], atender(s, "Atendimento", "btn btn--v", "", ico("balao")))}
<main id="conteudo">
<section class="hero" id="inicio">
  <div class="caixa hero__t">
    <h1 class="tit">${titulo(s.hero.titulo)}</h1>
    ${estrelaSolta("s1", "#B52E35")}${estrelaSolta("s2", "#347C4C")}${estrelaSolta("s3", "#8fbf8f")}
    <div class="hero__l"><p class="rv" style="--d:.4s">${t(s.hero.texto)}</p>
    <div class="acoes rv" style="--d:.55s">${atender(s, "Iniciar atendimento", "btn btn--v", "", ico("balao"))}<a class="btn btn--c" href="#etapas">Ver as etapas</a></div></div>
  </div>
  <div class="janela" data-in>${arte.panorama}<i class="cadente" aria-hidden="true"></i></div>
</section>

<section class="sobre" id="sobre">
  <div class="caixa"><h2 class="sobre__n rv">${ico("pin")}${t(s.sobre.nota)}</h2><p class="sobre__p">${luz(s.sobre.texto)}</p></div>
</section>

<section class="etapas" id="etapas">
  <div class="caixa">
    <h2 class="tit">${titulo(s.etapas.titulo)}</h2>
    <ol class="arcos">${[["cubo", "#347C4C", "#B52E35"], ["livro", "#DCE9D7", "#F4F0D2"], ["capelo", "#8fbf8f", "#F4F0D2"]].map(([n, l, p], i) => `<li class="arco a${i + 1}" data-in><div class="arco__c">${arte.arco(n, l, p)}</div><h3>${t(s.etapas.itens[i].nome)}</h3><p>${t(s.etapas.itens[i].texto)}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="vozes" id="vozes">
  <div class="caixa">
    <h2 class="rv">${t(s.vozes.titulo)}</h2>
    <ul>${s.vozes.itens.map((v) => `<li data-in><svg viewBox="-26 -26 52 52" aria-hidden="true">${arte.estrela(0, 0, 1, "currentColor")}</svg><blockquote class="tit">${titulo(v.frase)}</blockquote><p>${t(v.texto)}</p></li>`).join("")}</ul>
  </div>
</section>

<section class="galeria" id="galeria">
  <div class="caixa">
    <div class="centro"><h2 class="tit">${titulo(s.galeria.titulo)}</h2><p class="rv">${t(s.galeria.texto)}</p></div>
  </div>
  <ul class="album" tabindex="0" aria-label="Álbum, role para o lado">${s.galeria.itens.map((n, i) => `<li class="q${i + 1} rv" style="--d:${i * 0.1}s"><figure><div class="q">${arte.cenas[i]}</div><figcaption><b>${t(n)}</b>${ico("foto")}Espaço para foto</figcaption></figure></li>`).join("")}</ul>
</section>

<section class="acesso" id="acesso">
  <div class="caixa acesso__g">
    <div class="acesso__t"><h2 class="tit">${titulo(s.acesso.titulo)}</h2><p class="rv">${t(s.acesso.texto)}</p></div>
    <ul>${s.acesso.itens.map((x, i) => `<li class="rv" style="--d:${(i % 2) * 0.1}s"><div><span>${ic(x.icone)}</span><b>${t(x.nome)}</b></div></li>`).join("")}</ul>
  </div>
</section>

<section class="final" id="contato" data-prog>
  <svg class="final__e" viewBox="-26 -26 52 52" aria-hidden="true">${arte.estrela(0, 0, 1, "#3f8c58")}</svg>
  <div class="caixa"><h2 class="tit">${titulo(s.contato_final.titulo)}</h2><p class="rv">${t(s.contato_final.texto)}</p><div class="rv acoes">${atender(s, "Agendar uma visita", "btn btn--m", "visita", ico("calendario"))}${atender(s, "Consultar matrículas", "btn btn--e", "matricula")}</div></div>
</section>
</main>
<footer class="rodape"><div class="caixa">
  <div class="rodape__g"><span class="rodape__l"><img src="${s.logo.arquivo}" alt="Colégio El Shadday" width="${s.logo.w}" height="${s.logo.h}" loading="lazy"></span><p>Da Educação Infantil ao Ensino Médio<br>Conjunto Eduardo Gomes</p>
  <nav aria-label="Rodapé"><a href="#sobre">A escola</a><a href="#etapas">Etapas</a><a href="#vozes">Nosso jeito</a><a href="#acesso">Acesso rápido</a></nav></div>
  ${creditos(s)}
</div></footer>
<div class="fixo">${atender(s, "Atendimento", "btn btn--v", "", ico("balao"))}</div>`;

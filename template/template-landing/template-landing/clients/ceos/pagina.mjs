import { t, ico, titulo, atender, cabecalho, creditos } from "../../src/demo/kit.mjs";
import * as arte from "./arte.mjs";

const onda = (cls, d) => `<svg class="onda ${cls}" viewBox="0 0 2880 140" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
const ONDAS = onda("o1", "M0 70C240 0 480 0 720 70s480 70 720 0 480-70 720 0 480 70 720 0v70H0z")
  + onda("o2", "M0 80C240 20 480 20 720 80s480 60 720 0 480-60 720 0 480 60 720 0v60H0z")
  + onda("o3", "M0 96C240 50 480 50 720 96s480 46 720 0 480-46 720 0 480 46 720 0v44H0z");

export const atendimento = `<svg viewBox="-150 -140 300 700"><g fill="none" stroke-linecap="round"><path d="M0 110C-10 220 90 250 40 380S-60 520 0 700" stroke="#28d6d0" stroke-width="34"/><path d="M0 110c20 90-70 140-30 270S60 520 10 700" stroke="#fff" stroke-width="12"/></g>${arte.foguete}</svg>`;

export default (s) => `${cabecalho(s, [["sobre", "A escola"], ["etapas", "Etapas"], ["proposta", "Proposta"], ["galeria", "Galeria"], ["acesso", "Acesso rápido"]], atender(s, "Atendimento", "btn btn--tq", "", ico("balao")))}
<main id="conteudo">
<section class="hero" id="inicio" data-ponteiro>
  <svg class="arcos" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-60 520C80 120 520-80 1020 60"/><path d="M-80 640C40 160 560-120 1180 40"/><path d="M700 980C1240 900 1500 560 1420 120"/></svg>
  <div class="caixa hero__g">
    <div class="hero__t">
      <p class="selo rv"><b>Matrículas 2027</b> Educação Infantil e Fundamental</p>
      <h1 class="tit" style="--d:.1s">${titulo(s.hero.titulo)}</h1>
      <p class="hero__p rv" style="--d:.55s">${t(s.hero.texto)}</p>
      <div class="acoes rv" style="--d:.7s">${atender(s, "Iniciar atendimento", "btn btn--tq", "", ico("balao"))}<a class="btn btn--vidro" href="#proposta">Conhecer a proposta</a></div>
    </div>
    <div class="hero__a" data-in>${arte.hero}</div>
  </div>
  <div class="ondas">${ONDAS}</div>
</section>

<section class="sobre" id="sobre">
  <div class="caixa sobre__g">
    <div class="orbita" data-in>
      <svg viewBox="0 0 520 520" aria-hidden="true"><circle cx="260" cy="260" r="250"/><path class="corre" pathLength="1" d="M260 10a250 250 0 0 1 250 250"/><path class="corre c2" pathLength="1" d="M260 510A250 250 0 0 1 10 260"/></svg>
      <div class="orbita__logo"><img src="${s.logo.arquivo}" alt="" width="${s.logo.w}" height="${s.logo.h}" loading="lazy"></div>
    </div>
    <div>
      <h2 class="tit">${titulo(s.sobre.titulo)}</h2>
      ${s.sobre.textos.map((x, i) => `<p class="rv" style="--d:${0.15 + i * 0.12}s">${t(x)}</p>`).join("")}
    </div>
  </div>
</section>

<section class="etapas" id="etapas">
  <div class="caixa">
    <h2 class="tit">${titulo("Um caminho que cresce com a criança")}</h2>
    <div class="paineis">
      ${[arte.infantil, arte.fundamental].map((a, i) => `<article class="painel p${i + 1} rv" style="--d:${i * 0.15}s;--de:translateY(70px)">
        <div class="painel__t"><h3>${t(s.etapas[i].nome)}</h3><p>${t(s.etapas[i].texto)}</p></div>${a}
      </article>`).join("")}
    </div>
  </div>
</section>

<section class="proposta" id="proposta">
  <div class="ondas topo-onda">${ONDAS}</div>
  <div class="caixa" data-prog>
    <h2 class="tit">${titulo(s.proposta.titulo)}</h2>
    <div class="rio">
      <svg class="rio__d" viewBox="0 0 1240 520" preserveAspectRatio="none" aria-hidden="true"><path d="M-120 250C60 40 260 40 420 230S760 480 900 300 1180 60 1380 170"/><path class="anda" pathLength="1" d="M-120 250C60 40 260 40 420 230S760 480 900 300 1180 60 1380 170"/></svg>
      <ol>${s.proposta.itens.map((x, i) => `<li class="rv" style="--d:${i * 0.15}s;--de:scale(.7)"><span class="gota">${ico(x.icone)}</span><h3>${t(x.nome)}</h3><p>${t(x.texto)}</p></li>`).join("")}</ol>
    </div>
  </div>
  <div class="ondas">${ONDAS}</div>
</section>

<section class="galeria" id="galeria">
  <div class="caixa">
    <div class="duas"><h2 class="tit">${titulo(s.galeria.titulo)}</h2><p class="rv">${t(s.galeria.texto)}</p></div>
    <ul class="mosaico">${s.galeria.itens.map((n, i) => `<li class="m${i + 1} rv" style="--d:${i * 0.1}s"><figure>${arte.cenas[i]}<figcaption>${ico("foto")}<span><b>${t(n)}</b>Espaço para foto</span></figcaption></figure></li>`).join("")}</ul>
  </div>
</section>

<section class="acesso" id="acesso">
  <div class="caixa acesso__g">
    <div><h2 class="tit">${titulo(s.acesso.titulo)}</h2><p class="rv">${t(s.acesso.texto)}</p></div>
    <ul>${s.acesso.itens.map((x, i) => `<li class="rv" style="--d:${i * 0.12}s;--de:translateX(70px)"><span>${ico(x.icone)}</span><p><b>${t(x.nome)}</b>${t(x.texto)}</p></li>`).join("")}</ul>
  </div>
</section>

<section class="final" id="contato">
  <div class="caixa final__g">
    <div>
      <h2 class="tit">${titulo(s.contato_final.titulo)}</h2>
      <p class="rv">${t(s.contato_final.texto)}</p>
      <div class="rv acoes">${atender(s, "Agendar uma visita", "btn btn--tq", "visita", ico("calendario"))}${atender(s, "Consultar matrículas", "btn btn--vidro", "matricula")}</div>
    </div>
    <svg class="final__f" viewBox="-150 -190 300 560" aria-hidden="true"><g fill="none" stroke-linecap="round"><path class="rastro" d="M0 110C-10 220 90 250 40 380" stroke="#28d6d0" stroke-width="34"/><path class="rastro" d="M0 110c20 90-70 140-30 270" stroke="#fff" stroke-width="12"/></g><g class="voo">${arte.foguete}</g></svg>
  </div>
</section>
</main>
<footer class="rodape"><div class="caixa">
  <div class="rodape__g"><span class="rodape__l"><img src="${s.logo.arquivo}" alt="" width="${s.logo.w}" height="${s.logo.h}" loading="lazy"></span><p><b>${t(s.nome)}</b>Centro Educacional O Saber<br>São Cristóvão, Sergipe</p>
  <nav aria-label="Rodapé"><a href="#sobre">A escola</a><a href="#etapas">Etapas</a><a href="#proposta">Proposta</a><a href="#acesso">Acesso rápido</a></nav></div>
  ${creditos(s)}
</div></footer>
<div class="fixo">${atender(s, "Atendimento", "btn btn--tq", "", ico("balao"))}</div>`;

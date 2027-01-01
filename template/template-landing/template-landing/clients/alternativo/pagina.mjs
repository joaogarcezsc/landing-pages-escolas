import { t, ico, titulo, atender, cabecalho, creditos } from "../../src/demo/kit.mjs";
import * as arte from "./arte.mjs";

const chips = (l) => `<ul class="chips">${l.map((x, i) => `<li style="--i:${i}">${t(x)}</li>`).join("")}</ul>`;

export const atendimento = arte.robo;

export default (s) => {
  const f = s.faixa.map((x) => `<span>${t(x)}</span>`).join("");
  const a = s.atividades;
  return `${cabecalho(s, [["etapas", "Etapas"], ["integral", "Integral"], ["atividades", "Atividades"], ["galeria", "Galeria"], ["acesso", "Setores"]], atender(s, "Atendimento", "btn btn--r", "", ico("balao")))}
<main id="conteudo">
<section class="hero" id="inicio" data-ponteiro>
  <div class="caixa hero__g">
    <div class="hero__t">
      <h1 class="tit">${titulo(s.hero.titulo)}</h1>
      <p class="hero__p rv" style="--d:.5s">${t(s.hero.texto)}</p>
      <div class="acoes rv" style="--d:.65s">${atender(s, "Iniciar atendimento", "btn btn--r", "", ico("balao"))}<a class="btn btn--l" href="#atividades">Ver atividades</a></div>
    </div>
    <div class="hero__a" data-in>${arte.circuito(s.logo)}</div>
  </div>
</section>
<div class="faixa"><p class="faixa__c"><span class="faixa__g">${f}</span><span class="faixa__g" aria-hidden="true">${f}</span><span class="faixa__g" aria-hidden="true">${f}</span></p></div>

<section class="etapas" id="etapas">
  <div class="caixa duas"><h2 class="tit">${titulo(s.etapas.titulo)}</h2><p class="rv">${t(s.etapas.texto)}</p></div>
  <ol class="rampas">${s.etapas.itens.map((x, i) => `<li class="r${i + 1} rv" style="--d:${i * 0.1}s;--de:translateX(-90px)"><div><h3>${t(x.nome)}</h3><p><b>${t(x.completo)}</b>${t(x.texto)}</p>${ico("seta")}</div></li>`).join("")}</ol>
</section>

<section class="integral" id="integral" data-prog>
  <div class="caixa integral__g">
    <div class="integral__r" data-px=".05">${arte.relogio}</div>
    <div><p class="etq rv">Ensino Integral</p><h2 class="tit">${titulo(s.integral.titulo)}</h2><p class="rv integral__p">${t(s.integral.texto)}</p><p class="rv nota">${t(s.integral.nota)}</p></div>
  </div>
</section>

<section class="ativ" id="atividades">
  <div class="caixa">
    <h2 class="tit">${titulo(a.titulo)}</h2>
    <div class="painel">
      <article class="c1 rv" data-ponteiro><div><h3>${t(a.robotica.nome)}</h3><p>${t(a.robotica.texto)}</p></div>${arte.robo}</article>
      <article class="c2 rv" style="--d:.12s"><div><h3>${t(a.musica.nome)}</h3><p>${t(a.musica.texto)}</p>${chips(a.musica.itens)}</div><div class="eq" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i};--h:${30 + ((i * 47) % 70)}%"></i>`).join("")}</div></article>
      <article class="c3 rv" style="--d:.2s"><div><h3>${t(a.esporte.nome)}</h3><p>${t(a.esporte.texto)}</p>${chips(a.esporte.itens)}</div>${arte.quique}</article>
    </div>
    <p class="obs">${t(a.nota)}</p>
  </div>
</section>

<section class="galeria" id="galeria">
  <div class="caixa duas"><h2 class="tit">${titulo(s.galeria.titulo)}</h2><p class="rv">${t(s.galeria.texto)}</p></div>
  <ul class="quadros" tabindex="0" aria-label="Galeria, role para o lado">${s.galeria.itens.map((n, i) => `<li class="rv" style="--d:${i * 0.1}s"><figure>${arte.quadros[i]}<figcaption>${ico("foto")}<span><b>${t(n)}</b>Espaço para foto</span></figcaption></figure></li>`).join("")}</ul>
</section>

<section class="acesso" id="acesso">
  <div class="caixa">
    <div class="duas"><h2 class="tit">${titulo(s.acesso.titulo)}</h2><p class="rv">${t(s.acesso.texto)}</p></div>
    <ul class="setores">${s.acesso.itens.map((x, i) => `<li class="rv" style="--d:${(i % 5) * 0.07}s">${ico(x.icone)}<p><b>${t(x.nome)}</b>${x.texto ? t(x.texto) : ""}</p></li>`).join("")}</ul>
  </div>
</section>

<section class="final" id="contato" data-prog>
  <svg class="fios" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${["M-20 90H250L400 240V320H470", "M-20 540H200L320 420H470", "M1460 120H1190L1050 260V330H960", "M1460 560H1260L1110 410H960", "M720-20V60L640 130", "M720 660V590L800 530"].map((d, i) => `<path class="tr" d="${d}"/><path class="liga l${i % 3}" pathLength="1" d="${d}"/>`).join("")}</svg>
  <div class="caixa"><h2 class="tit">${titulo(s.contato_final.titulo)}</h2><p class="rv">${t(s.contato_final.texto)}</p><div class="rv acoes">${atender(s, "Agendar uma visita", "btn btn--r", "visita", ico("calendario"))}${atender(s, "Consultar matrículas", "btn btn--l", "matricula")}</div></div>
</section>
</main>
<footer class="rodape"><div class="caixa">
  <div class="rodape__g"><span class="rodape__l"><img src="${s.logo.arquivo}" alt="Colégio Alternativo" width="${s.logo.w}" height="${s.logo.h}" loading="lazy"></span><p>Do Infantil ao Médio<br>São Cristóvão, Sergipe</p>
  <nav aria-label="Rodapé"><a href="#etapas">Etapas</a><a href="#integral">Integral</a><a href="#atividades">Atividades</a><a href="#acesso">Setores</a></nav></div>
  ${creditos(s)}
</div></footer>
<div class="fixo">${atender(s, "Atendimento", "btn btn--r", "", ico("balao"))}</div>`;
};

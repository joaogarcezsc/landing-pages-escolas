// Ilustrações do Alternativo: circuito de conexões, relógio do Integral, robô e quadros da galeria.
import { ico } from "../../src/demo/kit.mjs";

const trilha = (d, cor, i) => `<path class="tr" d="${d}"/><path class="pulso" style="--i:${i}" pathLength="100" d="${d}" stroke="${cor}"/>`;
const no = (x, y, icone, nome, fundo, cor, i) => `<g class="no" style="--i:${i}"><circle cx="${x}" cy="${y}" r="72" fill="${fundo}" opacity=".2"/><circle cx="${x}" cy="${y}" r="54" fill="${fundo}"/>${ico(icone).replace("<svg ", `<svg x="${x - 27}" y="${y - 27}" width="54" height="54" color="${cor}" `)}<text x="${x}" y="${y + 100}">${nome}</text></g>`;

/** Circuito do hero: a marca no centro, ligada às áreas que a escola divulga. */
export const circuito = (logo) => `<svg class="circ" viewBox="0 0 720 740" role="img" aria-label="Ilustração: um circuito liga o Colégio Alternativo a Integral, Música, Robótica, Esporte e Ensino">
  <g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    ${trilha("M300 270V200L220 120H130", "#E51B36", 0)}${trilha("M420 270V170L470 110H590", "#A6CE19", 1)}${trilha("M478 400H540L590 350H620", "#fff", 2)}${trilha("M420 490V540L490 610H560", "#E51B36", 3)}${trilha("M300 490V560L250 610H170", "#A6CE19", 4)}
    <path class="tr f" d="M242 350H120L40 430V740M242 400H170L110 460V500M478 340H520L560 260H760M360 490V740M390 490V650L450 740M340 270V90L390 40V0"/>
  </g>
  <g fill="#032B4B" stroke="#4d86b3" stroke-width="5"><circle cx="110" cy="506" r="9"/></g>
  ${no(130, 120, "relogio", "Integral", "#E51B36", "#fff", 0)}${no(590, 110, "musica", "Música", "#A6CE19", "#062F50", 1)}${no(630, 350, "robo", "Robótica", "#fff", "#062F50", 2)}${no(560, 610, "bola", "Esporte", "#E51B36", "#fff", 3)}${no(160, 610, "capelo", "Ensino", "#A6CE19", "#062F50", 4)}
  <g class="chip"><path d="M262 252h196l38 38v180l-38 38H262l-38-38V290z" fill="#A6CE19"/><path d="M268 264h184l32 32v168l-32 32H268l-32-32V296z" fill="#fff"/><image href="${logo.arquivo}" x="262" y="${(380 - (196 * logo.h) / logo.w / 2).toFixed(1)}" width="196" height="${((196 * logo.h) / logo.w).toFixed(1)}"/></g>
</svg>`;

export const relogio = `<svg class="relo" viewBox="-260 -260 520 520" aria-hidden="true">
  <circle r="250" fill="#b80f27"/><circle r="206" fill="#fff"/>
  ${Array.from({ length: 12 }, (_, i) => `<path d="M0-${i % 3 ? 184 : 188}V-${i % 3 ? 166 : 150}" stroke="#062F50" stroke-width="${i % 3 ? 7 : 14}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join("")}
  <path class="volta" pathLength="100" d="M0-228A228 228 0 1 1-.1-228" fill="none" stroke="#A6CE19" stroke-width="28"/>
  <path class="ph" d="M0 20V-92" stroke="#062F50" stroke-width="20" stroke-linecap="round"/><path class="pm" d="M0 30V-140" stroke="#E51B36" stroke-width="12" stroke-linecap="round"/><circle r="17" fill="#062F50"/>
</svg>`;

export const robo = `<svg class="robo" viewBox="0 0 520 430" aria-hidden="true">
  <path d="M40 430c0-60 40-100 100-100h240c60 0 100 40 100 100z" fill="#174F83"/><path d="M180 330h160v100H180z" fill="#062F50"/><circle cx="222" cy="384" r="14" fill="#E51B36"/><circle cx="260" cy="384" r="14" fill="#A6CE19"/><circle cx="298" cy="384" r="14" fill="#fff"/>
  <path d="M220 290h80v50h-80z" fill="#8fb3cf"/><path d="M220 290h80v16h-80z" fill="#6d97b8"/>
  <g class="cabeca"><path d="M260 92V46" stroke="#062F50" stroke-width="12"/><circle class="led" cx="260" cy="34" r="20" fill="#E51B36"/>
    <rect x="62" y="156" width="40" height="84" rx="14" fill="#E51B36"/><rect x="418" y="156" width="40" height="84" rx="14" fill="#b80f27"/>
    <rect x="90" y="88" width="340" height="216" rx="62" fill="#A6CE19"/><path d="M368 88a62 62 0 0 1 62 62v92a62 62 0 0 1-62 62h-30c30-60 30-150 0-216z" fill="#8cb00f"/>
    <rect x="122" y="122" width="276" height="148" rx="42" fill="#062F50"/>
    <g fill="#fff"><circle cx="206" cy="184" r="34"/><circle cx="314" cy="184" r="34"/></g>
    <g class="olho" fill="#062F50"><circle cx="206" cy="184" r="19"/><circle cx="314" cy="184" r="19"/><g fill="#fff"><circle cx="213" cy="177" r="6"/><circle cx="321" cy="177" r="6"/></g></g>
    <path d="M222 236c22 14 54 14 76 0" stroke="#A6CE19" stroke-width="9" fill="none" stroke-linecap="round"/></g>
</svg>`;

export const quique = `<svg class="quique" viewBox="0 0 520 250" aria-hidden="true">
  <path d="M0 222h520" stroke="#ffffff55" stroke-width="5"/><path d="M-20 222C40 20 130 20 190 222 230 90 300 90 340 222 366 150 410 150 436 222" fill="none" stroke="#A6CE19" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/>
  <g class="bola"><g class="giro"><circle r="36" fill="#fff"/><path d="m0-15 14.300 10.400-5.500 16.800H-8.800l-5.500-16.800z" fill="#062F50"/><path d="M0-15v-20M14.300-4.600l19-6.200M8.800 12.200l12 16M-8.800 12.200l-12 16M-14.300-4.600l-19-6.200" stroke="#062F50" stroke-width="5"/></g></g>
</svg>`;

const Q = (c) => `<svg viewBox="0 0 400 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${c}</svg>`;
export const quadros = [
  Q(`<path fill="#174F83" d="M0 0h400v480H0z"/><path d="M0 360h400v120H0z" fill="#062F50"/><path d="M60 90h280v170H60z" fill="#fff"/><path d="M60 90h280v22H60z" fill="#A6CE19"/><path d="M96 210l50-50 40 30 70-60" stroke="#E51B36" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M110 360h180v-26H110zM126 360h18v70h-18zM256 360h18v70h-18z" fill="#E51B36"/>`),
  Q(`<path fill="#E51B36" d="M0 0h400v480H0z"/><path d="M0 0h400L250 480H60z" fill="#f23a53"/><path d="M0 400h400v80H0z" fill="#b80f27"/><ellipse cx="200" cy="330" rx="76" ry="70" fill="#fff"/><ellipse cx="200" cy="232" rx="56" ry="52" fill="#fff"/><path d="M188 60h24v190h-24z" fill="#062F50"/><path d="M180 40h40v44h-40z" fill="#A6CE19"/><circle cx="200" cy="262" r="26" fill="#062F50"/><path d="M168 346h64" stroke="#062F50" stroke-width="12" stroke-linecap="round"/>`),
  Q(`<path fill="#A6CE19" d="M0 0h400v480H0z"/><path d="M0 380h400v100H0z" fill="#062F50"/><g fill="#062F50"><path d="M132 150a80 80 0 1 1 .1 0zm0-46a34 34 0 1 0-.1 0z" transform="translate(40 60)"/></g><circle cx="172" cy="130" r="92" fill="none" stroke="#062F50" stroke-width="26" stroke-dasharray="34 38.200"/><circle cx="278" cy="268" r="58" fill="none" stroke="#E51B36" stroke-width="40"/><circle cx="278" cy="268" r="84" fill="none" stroke="#E51B36" stroke-width="22" stroke-dasharray="26 26.800"/>`),
  Q(`<path fill="#fff" d="M0 0h400v480H0z"/><path fill="#dfeaf2" d="M0 0h400v480H0z"/><path d="M0 330l400-60v210H0z" fill="#174F83"/><path d="M70 380V130h260v250" fill="none" stroke="#062F50" stroke-width="14"/><path d="M110 130v240M150 130v234M190 130v228M230 130v222M270 130v216M70 180h260M70 230h260M70 280h260" stroke="#8fb3cf" stroke-width="3"/><circle cx="250" cy="300" r="48" fill="#E51B36"/><path d="M202 300a48 48 0 0 1 96 0M250 252v96" stroke="#fff" stroke-width="6" fill="none"/>`),
];

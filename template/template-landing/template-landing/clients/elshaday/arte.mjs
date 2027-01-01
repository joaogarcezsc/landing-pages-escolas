// Ilustrações do El Shadday: observatório e constelações.
// As estrelas de cinco pontas são decorativas; o símbolo da logomarca não é usado como grafismo.
const E5 = "M0-20 6.200-7.100 20.400-5.200 10 4.600 12.600 18.700 0 11.900-12.600 18.700-10 4.600-20.400-5.200-6.200-7.100z";
export const estrela = (x, y, e, cor = "#F4F0D2", cls = "") =>
  `<g transform="translate(${x} ${y}) scale(${e})"><path class="${cls}" d="${E5}" fill="${cor}" stroke="${cor}" stroke-width="5" stroke-linejoin="round"/></g>`;

const DES = {
  cubo: { p: [[20, 48], [85, 16], [150, 48], [85, 80], [20, 118], [85, 152], [150, 118]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [4, 5], [5, 6], [6, 2], [3, 5]] },
  livro: { p: [[85, 48], [48, 26], [4, 30], [4, 122], [48, 118], [85, 142], [122, 118], [166, 122], [166, 30], [122, 26]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 0], [0, 5]] },
  capelo: { p: [[0, 56], [85, 18], [170, 56], [85, 94], [38, 76], [38, 122], [85, 144], [132, 122], [132, 76], [170, 112]], l: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 8], [2, 9]] },
};
/** Constelação: as linhas se desenham e as estrelas acendem em sequência. */
export function constelacao(nome, { x = 0, y = 0, e = 1, linha = "#DCE9D7", ponto = "#F4F0D2", atraso = 0 } = {}) {
  const { p, l } = DES[nome];
  return `<g class="const c-${nome}" transform="translate(${x} ${y}) scale(${e})" style="--a:${atraso}s">
    ${l.map(([a, b], i) => `<path pathLength="1" style="--i:${i}" d="M${p[a]}L${p[b]}" stroke="${linha}" stroke-width="2.200" stroke-linecap="round" fill="none"/>`).join("")}
    ${p.map(([px, py], i) => `<g transform="translate(${px} ${py}) scale(${i % 3 ? 0.3 : 0.46})"><path class="pt" style="--i:${i}" d="${E5}" fill="${ponto}" stroke="${ponto}" stroke-width="7" stroke-linejoin="round"/></g>`).join("")}
  </g>`;
}

const ceu = Array.from({ length: 64 }, (_, i) => {
  const x = (i * 227 + 61) % 1600, y = (i * i * 37 + 29) % 430, r = 1.2 + ((i * 7) % 5) * 0.45;
  return `<circle class="${i % 3 ? "" : "pisca"}" style="--i:${i % 9}" cx="${x}" cy="${y}" r="${r.toFixed(1)}"/>`;
}).join("");

const arvore = (x, y, e, c1, c2) => `<g transform="translate(${x} ${y}) scale(${e})"><path d="M-5 0h10v-60H-5z" fill="${c2}"/><path d="M0-190c44 0 62 42 54 80 14 40-16 72-54 72s-68-32-54-72c-8-38 10-80 54-80z" fill="${c1}"/><path d="M0-190c44 0 62 42 54 80 14 40-16 72-54 72 30-40 32-110 0-152z" fill="${c2}"/></g>`;

const telescopio = `<g transform="translate(800 500)">
  <g stroke="#122e1d" stroke-width="13" stroke-linecap="round"><path d="M0-96-62 62M0-96 62 62"/><path d="M0-96 4 66" stroke="#1b4429"/></g>
  <path d="M-34 0h70" stroke="#122e1d" stroke-width="7"/>
  <g class="tubo"><g transform="translate(0 -112) rotate(-34)">
    <rect x="-128" y="-19" width="44" height="38" rx="7" fill="#122e1d"/><rect x="-92" y="-26" width="120" height="52" rx="8" fill="#F4F0D2"/><path d="M-92 4H28v14a8 8 0 0 1-8 8H-84a8 8 0 0 1-8-8z" fill="#d6cf9f"/>
    <rect x="18" y="-36" width="138" height="72" rx="9" fill="#F4F0D2"/><path d="M18 6h138v21a9 9 0 0 1-9 9H27a9 9 0 0 1-9-9z" fill="#d6cf9f"/>
    <rect x="18" y="-36" width="18" height="72" rx="5" fill="#B52E35"/><rect x="146" y="-43" width="26" height="86" rx="8" fill="#B52E35"/><path d="M146 8h26v27a8 8 0 0 1-8 8h-10a8 8 0 0 1-8-8z" fill="#8d2229"/>
    <circle r="17" fill="#245D3A"/><circle r="7" fill="#F4F0D2"/></g></g>
</g>`;

export const panorama = `<svg class="pano" viewBox="0 0 1600 720" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Ilustração: um telescópio sobre uma colina aponta para constelações em forma de bloco de montar, livro e capelo">
  <defs><linearGradient id="ceu" x2="0" y2="1"><stop stop-color="#12331f"/><stop offset=".55" stop-color="#245D3A"/><stop offset="1" stop-color="#5f9d68"/></linearGradient></defs>
  <path fill="url(#ceu)" d="M0 0h1600v720H0z"/><g fill="#F4F0D2">${ceu}</g>
  <g data-px="-.05"><circle cx="1210" cy="430" r="150" fill="#F4F0D2"/><path d="M1210 280a150 150 0 0 1 0 300 190 190 0 0 0 0-300z" fill="#e3dcae"/></g>
  ${constelacao("cubo", { x: 400, y: 190, e: 1, atraso: 1 })}${constelacao("livro", { x: 690, y: 84, e: 1.15, atraso: 1.5 })}${constelacao("capelo", { x: 1000, y: 120, e: 1.2, atraso: 2 })}
  <path d="M0 560c220-110 420-90 640-30s520 20 960-90v280H0z" fill="#4a8d58"/>
  ${arvore(250, 540, 0.8, "#347C4C", "#2b6a40")}${arvore(338, 560, 0.58, "#3b8552", "#2f7145")}${arvore(1400, 540, 1, "#347C4C", "#2b6a40")}${arvore(1300, 556, 0.66, "#3b8552", "#2f7145")}
  <path d="M0 660c300-50 500-130 800-120s560 110 800 60v120H0z" fill="#245D3A"/>
  ${telescopio}
  <path d="M0 700c260-50 560-90 860-60s520 50 740 20v60H0z" fill="#173f28"/>
  ${arvore(90, 700, 1.15, "#1d4e31", "#173f28")}${arvore(1520, 700, 1.3, "#1d4e31", "#173f28")}
</svg>`;

export const arco = (nome, linha, ponto) => `<svg viewBox="-18 -6 206 176" aria-hidden="true">${constelacao(nome, { linha, ponto })}</svg>`;

export const cenas = [
  `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#DCE9D7" d="M0 0h300v400H0z"/><circle cx="150" cy="150" r="70" fill="#F4F0D2"/><path d="M0 280c90-50 200-50 300 0v120H0z" fill="#347C4C"/><path d="M150 310V200" stroke="#245D3A" stroke-width="10" stroke-linecap="round"/><path d="M150 236c-46 0-62-30-62-54 38 0 62 20 62 54zM150 214c0-40 26-60 66-60 0 40-26 60-66 60z" fill="#245D3A"/></svg>`,
  `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#B52E35" d="M0 0h400v400H0z"/><g fill="#F4F0D2"><circle cx="128" cy="170" r="40"/><circle cx="200" cy="140" r="46"/><circle cx="272" cy="170" r="40"/></g><path d="M58 330c0-70 30-104 70-104s58 20 72 20 32-20 72-20 70 34 70 104v70H58z" fill="#8d2229"/><path d="M126 330c0-90 34-128 74-128s74 38 74 128v70H126z" fill="#d9575d"/></svg>`,
  `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#245D3A" d="M0 0h300v400H0z"/><path d="M0 300h300v100H0z" fill="#173f28"/><path d="M84 268h132v32H84z" fill="#F4F0D2"/><path d="M98 236h120v32H98z" fill="#B52E35"/><path d="M78 204h124v32H78z" fill="#8fbf8f"/>${estrela(150, 120, 2.2)}</svg>`,
  `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#F0E6A8" d="M0 0h400v400H0z"/><path d="M0 300c130-60 270-60 400 0v100H0z" fill="#8fbf8f"/><g stroke="#347C4C" stroke-width="4" fill="none"><path d="M130 190c10 60 60 60 66 130M206 160v160M280 190c-10 60-60 60-70 130"/></g><ellipse cx="128" cy="140" rx="42" ry="52" fill="#347C4C"/><ellipse cx="280" cy="140" rx="42" ry="52" fill="#245D3A"/><ellipse cx="206" cy="106" rx="46" ry="58" fill="#B52E35"/></svg>`,
];

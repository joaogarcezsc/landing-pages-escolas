// Ilustrações do CEOS: livro aberto, fitas de fluxo e lápis-foguete.
const livro = `<g class="livro">
  <ellipse cx="340" cy="694" rx="270" ry="20" fill="#04103a" opacity=".45"/>
  <path d="M340 606C280 556 180 548 84 572v112c96-22 196-14 256 30 60-44 160-52 256-30V572c-96-24-196-16-256 34z" fill="#0a47b8"/>
  <path d="M340 598C284 548 190 538 100 560v104c90-20 184-10 240 36z" fill="#fff"/>
  <path d="M340 598c56-50 150-60 240-38v104c-90-20-184-10-240 36z" fill="#d6effc"/>
  <path d="M340 598c-16-15-36-26-58-34v102c22 8 42 19 58 34z" fill="#bfe3f7"/>
  <g fill="none" stroke="#9fd0ec" stroke-width="6" stroke-linecap="round"><path d="M128 586c38-5 82-3 122 8M128 612c38-5 82-3 122 8M128 638c26-4 54-4 84 2"/><path stroke="#7fbfe4" d="M552 586c-38-5-82-3-122 8M552 612c-38-5-82-3-122 8M552 638c-26-4-54-4-84 2"/></g>
</g>`;

export const foguete = `<g class="foguete">
  <path d="M-32 30c-34 16-44 46-40 78l40-22zM32 30c34 16 44 46 40 78L32 86z" fill="#13c9e8"/><path d="M32 30c34 16 44 46 40 78L32 86z" fill="#0aa3c9"/>
  <path d="M-32-58 0-124l32 66v118h-64z" fill="#ffe2bf"/><path d="M0-124 32-58v20L8-58z" fill="#f2c795"/>
  <path d="M-11-101 0-124l11 23c-7 5-15 5-22 0z" fill="#071b55"/>
  <path d="M-32-58c7-10 15-10 21 0 7-10 15-10 22 0 6-10 14-10 21 0V66h-64z" fill="#fff"/>
  <path d="M11-58c6-10 14-10 21 0V66H11z" fill="#bfe3f7"/>
  <circle cy="-8" r="19" fill="#13c9e8"/><circle cy="-8" r="12.500" fill="#071b55"/><path d="M-7-12a8 8 0 0 1 7-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M-32 66h64v16h-64z" fill="#0757c8"/><path d="M-28 82h56v10a14 14 0 0 1-14 14h-28a14 14 0 0 1-14-14z" fill="#28d6d0"/>
</g>`;

const fita = (d, cor, w, i) => `<path class="fita" style="--i:${i}" pathLength="1" d="${d}" stroke="${cor}" stroke-width="${w}"/>`;

export const hero = `<svg class="arte" viewBox="0 0 680 730" role="img" aria-label="Ilustração: fitas coloridas saem de um livro aberto e impulsionam um lápis em forma de foguete">
  <defs><linearGradient id="sol" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#28d6d0"/><stop offset="1" stop-color="#0757c8"/></linearGradient>
  <linearGradient id="f1" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#0757c8"/><stop offset=".5" stop-color="#13c9e8"/><stop offset="1" stop-color="#9df3f0"/></linearGradient></defs>
  <g data-px=".06"><circle class="sol" cx="346" cy="330" r="238" fill="url(#sol)"/></g>
  <g fill="none" stroke="#9df3f0" stroke-opacity=".4" stroke-width="2"><circle cx="346" cy="330" r="284"/><circle cx="346" cy="330" r="326" stroke-opacity=".2"/></g>
  <g class="gira"><circle cx="346" cy="46" r="11" fill="#fff"/><circle cx="62" cy="330" r="17" fill="#28d6d0"/><circle cx="592" cy="472" r="8" fill="#13c9e8"/></g>
  ${livro}
  <g fill="none" stroke-linecap="round">
    ${fita("M340 640C330 500 96 520 120 380S360 250 420 340 330 480 300 380 380 210 506 172", "#071b55", 52, 0)}
    ${fita("M340 640C330 500 96 520 120 380S360 250 420 340 330 480 300 380 380 210 506 172", "url(#f1)", 38, 0)}
    ${fita("M340 644C380 540 610 560 580 440S470 330 430 300 430 230 498 180", "#28d6d0", 20, 2)}
    ${fita("M340 640C336 560 190 590 210 470S300 190 500 164", "#fff", 11, 3)}
  </g>
  <g transform="translate(560 124) rotate(52)"><g class="voo">${foguete}</g></g>
  <g class="bolhas" font-family="Nunito,sans-serif" font-weight="900" text-anchor="middle">
    <g style="--i:0"><circle cx="118" cy="214" r="46" fill="#fff"/><text x="118" y="233" font-size="54" fill="#0757c8">A</text></g>
    <g style="--i:1"><circle cx="604" cy="330" r="38" fill="#071b55"/><text x="604" y="347" font-size="48" fill="#28d6d0">+</text></g>
    <g style="--i:2"><circle cx="268" cy="118" r="33" fill="#13c9e8"/><text x="268" y="131" font-size="36" fill="#071b55">2</text></g>
  </g>
</svg>`;

export const infantil = `<svg viewBox="0 0 420 320" aria-hidden="true">
  <circle class="nasce" cx="292" cy="128" r="84" fill="#fff" opacity=".9"/><circle class="nasce" cx="292" cy="128" r="58" fill="#13c9e8" opacity=".5"/>
  <path d="M-300 330C-200 330-60 291 0 262c90-44 180-44 420-8 90 12 200 20 300 46v60H-300z" fill="#0d9fb4"/>
  <g class="pula" style="--i:0"><rect x="52" y="186" width="98" height="98" rx="16" fill="#0757c8"/><path d="M134 186h0a16 16 0 0 1 16 16v66a16 16 0 0 1-16 16z" fill="#082b83"/><text x="94" y="256" font-size="68" font-weight="900" font-family="Nunito,sans-serif" text-anchor="middle" fill="#fff">A</text></g>
  <g class="pula" style="--i:1"><path d="M160 284a50 50 0 0 1 100 0z" fill="#fff"/><path d="M222 237a50 50 0 0 1 38 47h-26a90 90 0 0 0-12-47z" fill="#c9ecf7"/></g>
  <g class="pula" style="--i:2"><path d="m326 168 62 116H264z" fill="#071b55" stroke="#071b55" stroke-width="14" stroke-linejoin="round"/><circle cx="326" cy="248" r="14" fill="#28d6d0"/></g>
  <g class="pula" style="--i:3"><rect x="72" y="112" width="62" height="74" rx="14" fill="#fff"/><path d="M103 168s-20-11-20-25a11 11 0 0 1 20-6 11 11 0 0 1 20 6c0 14-20 25-20 25z" fill="#0757c8"/></g>
</svg>`;

export const fundamental = `<svg viewBox="0 0 420 320" aria-hidden="true">
  <circle cx="262" cy="134" r="92" fill="#0757c8"/><path d="M190 76c40 26 120 20 156 96a92 92 0 0 1-110 50c30-60-20-90-46-146z" fill="#13c9e8"/>
  <g fill="none" stroke="#9df3f0" stroke-width="7" stroke-linecap="round"><path class="anel" d="M124 196c-20-40 90-106 190-118s120 24 60 66-210 90-250 52z"/></g>
  <g class="lua"><circle cx="372" cy="86" r="17" fill="#fff"/></g>
  <path d="M-300 330C-220 330-90 306 0 276c120-40 260-44 420-14 90 16 200 20 300 48v60H-300z" fill="#04123f"/>
  <g><rect x="42" y="236" width="170" height="34" rx="8" fill="#fff"/><path d="M42 244a8 8 0 0 1 8-8h22v34H50a8 8 0 0 1-8-8z" fill="#28d6d0"/><rect x="62" y="202" width="150" height="34" rx="8" fill="#13c9e8"/><path d="M180 202h24a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-24z" fill="#0757c8"/><rect x="48" y="168" width="140" height="34" rx="8" fill="#0a47b8"/><path d="M62 180h80M62 190h50" stroke="#9df3f0" stroke-width="4" stroke-linecap="round"/></g>
  <g class="pula" style="--i:1" ><path d="M116 88 50 118l66 30 66-30z" fill="#fff"/><path d="M80 134v22c16 14 56 14 72 0v-22l-36 16z" fill="#c9ecf7"/><path d="M182 118v34" stroke="#28d6d0" stroke-width="5" stroke-linecap="round"/><circle cx="182" cy="156" r="7" fill="#28d6d0"/></g>
</svg>`;

// Molduras da galeria: cenas ilustradas, sem simular fotos da escola.
export const cenas = [
  `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#28d6d0" d="M0 0h400v400H0z"/><circle cx="300" cy="110" r="64" fill="#fff"/><path d="M0 260c100-60 200 20 400-50v190H0z" fill="#13a9c4"/><path d="M0 320c140-60 260 10 400-30v110H0z" fill="#0757c8"/><path d="M176 318V196" stroke="#071b55" stroke-width="12" stroke-linecap="round"/><path d="M176 232c-58 0-74-40-74-66 46 0 74 22 74 66zM176 206c0-52 32-74 78-74 0 46-26 74-78 74z" fill="#071b55"/></svg>`,
  `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#082b83" d="M0 0h400v400H0z"/><circle cx="150" cy="210" r="108" fill="#13c9e8"/><circle cx="258" cy="210" r="108" fill="#28d6d0"/><path d="M204 116a108 108 0 0 1 0 188 108 108 0 0 1 0-188z" fill="#fff"/><path d="M204 246s-30-18-30-40a17 17 0 0 1 30-10 17 17 0 0 1 30 10c0 22-30 40-30 40z" fill="#0757c8"/></svg>`,
  `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#cdeefb" d="M0 0h400v400H0z"/><path d="M0 300h400v100H0z" fill="#0757c8"/><path d="M200 220c-40-34-100-36-150-22v96c50-14 110-12 150 22 40-34 100-36 150-22v-96c-50-14-110-12-150 22z" fill="#071b55"/><path d="M200 210c-36-32-92-34-138-22v90c46-12 102-10 138 22z" fill="#fff"/><path d="M200 210c36-32 92-34 138-22v90c-46-12-102-10-138 22z" fill="#e6f7fd"/><circle cx="200" cy="106" r="42" fill="#28d6d0"/><path d="M200 36v-14M130 106h-14M284 106h-14M150 56l-10-10M250 56l10-10" stroke="#0757c8" stroke-width="10" stroke-linecap="round"/></svg>`,
  `<svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#0757c8" d="M0 0h400v400H0z"/><path d="M-20 90C80 180 320 180 420 90" stroke="#fff" stroke-width="6" fill="none"/><path d="M52 130l58 24-40 50zM142 160l62 6-32 56zM236 166l60-14-12 62zM322 144l54-32 8 62z" fill="#28d6d0"/><path d="M52 130l58 24-40 50zM236 166l60-14-12 62z" fill="#fff"/><path d="M0 330c120-50 280-50 400 0v70H0z" fill="#071b55"/><g fill="#13c9e8"><circle cx="90" cy="280" r="9"/><circle cx="210" cy="270" r="13"/><circle cx="320" cy="290" r="9"/></g></svg>`,
];

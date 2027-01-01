// Transforma config.tema em variáveis CSS e @font-face.
const toRgb = (hex) => {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) throw new Error(`Cor inválida: "${hex}". Use o formato #rrggbb.`);
  return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
};
/** Mistura duas cores; peso = quanto da primeira. */
const mix = (a, b, weight) => {
  const [x, y] = [toRgb(a), toRgb(b)];
  return "#" + x.map((v, i) => Math.round(v * weight + y[i] * (1 - weight)).toString(16).padStart(2, "0")).join("");
};

export function themeCss({ cores, fontes = {}, ajustes = {} }) {
  const c = cores;
  const vars = {
    primary: c.primaria, "primary-ink": c.primariaEscura, "primary-soft": c.primariaClara,
    secondary: c.secundaria, "secondary-ink": c.secundariaEscura, "secondary-soft": c.secundariaClara,
    accent: c.apoio, ink: c.titulos, text: c.texto, paper: c.fundo,
  };
  Object.values(vars).forEach(toRgb); // valida as dez cores obrigatórias
  // Tons derivados: calculados sozinhos; config.tema.ajustes permite fixar qualquer um.
  Object.assign(vars, {
    "ink-hover": mix(c.titulos, "#ffffff", 0.9), stripe: mix(c.titulos, "#ffffff", 0.05),
    track: mix(c.titulos, "#ffffff", 0.08), border: mix(c.titulos, "#ffffff", 0.15),
    "border-strong": mix(c.titulos, "#ffffff", 0.24), "on-ink": mix(c.titulos, "#ffffff", 0.16),
    "primary-pale": mix(c.primaria, "#ffffff", 0.45), "primary-mid": mix(c.primaria, "#ffffff", 0.55),
    "ribbon-1": c.primaria, "ribbon-2": c.apoio, "ribbon-3": c.secundaria,
    "deep-1": c.primariaEscura, "deep-2": mix(c.primariaEscura, c.secundariaEscura, 0.5), "deep-3": c.secundariaEscura,
    whatsapp: "#0d7c43", "whatsapp-hover": "#096636",
  }, ajustes);
  vars["ink-rgb"] = toRgb(vars.ink).join(" ");
  vars["paper-rgb"] = toRgb(vars.paper).join(" ");

  const fallback = "system-ui,sans-serif";
  const family = (f) => (f ? `${f.nome},${f.reserva || fallback}` : fallback);
  vars.display = family(fontes.titulo);
  vars.body = family(fontes.texto);
  vars.dock = "calc(76px + env(safe-area-inset-bottom))";

  const faces = [fontes.titulo, fontes.texto].filter((f) => f?.arquivo).map((f) =>
    `@font-face{font-family:${f.nome};src:url(../assets/fonts/${f.arquivo}) format("woff2");font-weight:${f.pesos || "400 700"};font-display:swap}`);
  const root = Object.entries(vars).map(([k, v]) => `  --${k}:${v};`).join("\n");
  return `${faces.join("\n")}\n:root{\n${root}\n}\n`;
}

#!/usr/bin/env node
// Uso:  node build.mjs <cliente>      ex.: node build.mjs joana-joao
//       node build.mjs --todos
//       node build.mjs <cliente> --servir    (gera e abre um servidor local em http://localhost:8000)
// Lê clients/<cliente>/ e gera o site pronto em dist/<cliente>/. Sem dependências.
// Cliente com pagina.mjs = página sob medida (ver src/demo/); sem ele = modelo-base por seções.
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import vm from "node:vm";
import { fileURLToPath, pathToFileURL } from "node:url";
import { attr } from "./src/helpers.mjs";
import { documentHead, header, footer, contactDock, flowDialog } from "./src/layout.mjs";
import { themeCss } from "./src/theme.mjs";
import { imageSize } from "./src/image-size.mjs";
import hero from "./src/sections/hero.mjs";
import pillars from "./src/sections/pillars.mjs";
import offer from "./src/sections/offer.mjs";
import gallery from "./src/sections/gallery.mjs";
import cta from "./src/sections/cta.mjs";
import { documento } from "./src/demo/kit.mjs";

// Para criar um novo tipo de seção: crie o arquivo em src/sections e registre aqui.
const SECTIONS = { hero, pilares: pillars, oferta: offer, galeria: gallery, chamada: cta };

const ROOT = path.dirname(fileURLToPath(import.meta.url));

function loadConfig(dir) {
  const file = path.join(dir, "config.js");
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, "utf8"), sandbox, { filename: file });
  if (!sandbox.window.SITE_CONFIG) throw new Error(`${file} precisa definir window.SITE_CONFIG`);
  // cópia para objetos "deste" contexto
  return JSON.parse(JSON.stringify(sandbox.window.SITE_CONFIG));
}

function validate(site, sections) {
  const fail = (msg) => { throw new Error(msg); };
  for (const key of ["nome", "logo", "favicon", "seo", "tema", "contato", "secoes"]) if (!site[key]) fail(`Falta "${key}" no config.js`);
  if (!/^\d{12,13}$/.test(site.contato.whatsapp)) fail('contato.whatsapp deve ter só números, com 55 e DDD. Ex.: "5579999999999"');
  if (!sections.length) fail("Nenhuma seção ativa em secoes");
  const ids = sections.map((s) => s.id);
  if (new Set(ids).size !== ids.length) fail("Há seções com o mesmo id");
  for (const s of sections) if (!SECTIONS[s.tipo]) fail(`Tipo de seção desconhecido: "${s.tipo}". Use: ${Object.keys(SECTIONS).join(", ")}`);
  for (const [name, flow] of Object.entries(site.fluxos || {})) {
    for (const id of flow.etapas) {
      const step = site.etapas?.[id] || fail(`Formulário "${name}" usa a etapa "${id}", que não existe em etapas`);
      if (step.tipo === "opcoes" && !site.listas?.[step.lista]) fail(`Etapa "${id}" usa a lista "${step.lista}", que não existe em listas`);
      if (step.tipo === "dataHora" && !site.horario) fail(`Etapa "${id}" precisa de "horario" no config.js`);
    }
  }
}

/** Página sob medida: config.js (textos) + pagina.mjs (composição) + style.css (aparência). */
async function buildCustom(client, dir, site) {
  const need = (file) => {
    if (!file || !fs.existsSync(path.join(dir, file))) throw new Error(`Arquivo não encontrado: clients/${client}/${file}`);
    return path.join(dir, file);
  };
  for (const key of ["nome", "logo", "favicon", "seo", "contato", "atendimento", "fontes", "corTema"]) if (!site[key]) throw new Error(`Falta "${key}" em clients/${client}/config.js`);
  const { whatsapp } = site.contato;
  if (whatsapp && !/^\d{12,13}$/.test(whatsapp)) throw new Error('contato.whatsapp deve ter só números, com 55 e DDD, ou ficar vazio ("") enquanto não for confirmado');
  need(site.favicon);
  need(site.seo.imagemSocial);
  site.fontes.forEach((f) => need(`assets/fonts/${f}`));
  const logo = imageSize(need(site.logo.arquivo));
  Object.assign(site.logo, { w: logo.width, h: logo.height });

  const { default: pagina, atendimento: arteAtendimento } = await import(pathToFileURL(need("pagina.mjs")));
  const html = documento(site, { corpo: pagina(site), cliente: client, arteAtendimento });
  const demo = path.join(ROOT, "src", "demo");
  const out = path.join(ROOT, "dist", client);
  fs.rmSync(out, { recursive: true, force: true });
  for (const d of ["css", "js"]) fs.mkdirSync(path.join(out, d), { recursive: true });
  fs.cpSync(path.join(dir, "assets"), path.join(out, "assets"), { recursive: true });
  for (const f of ["demo.js", "atendimento.js"]) fs.copyFileSync(path.join(demo, f), path.join(out, "js", f));
  fs.writeFileSync(path.join(out, "css", "style.css"), ["base.css", "atendimento.css"].map((f) => fs.readFileSync(path.join(demo, f), "utf8")).join("") + fs.readFileSync(need("style.css"), "utf8"));
  fs.writeFileSync(path.join(out, "index.html"), html);
  console.log(`✔ ${client} -> dist/${client}/`);
  if (!whatsapp) console.log("  pendente: contato.whatsapp vazio; o atendimento funciona até a conferência e oferece copiar a mensagem.");
}

async function build(client) {
  const dir = path.join(ROOT, "clients", client);
  if (!fs.existsSync(path.join(dir, "config.js"))) throw new Error(`Cliente não encontrado: clients/${client}/config.js`);
  const site = loadConfig(dir);
  if (fs.existsSync(path.join(dir, "pagina.mjs"))) return buildCustom(client, dir, site);
  const sections = (site.secoes || []).filter((s) => s.ativo !== false);
  validate(site, sections);

  const need = (file) => {
    const full = path.join(dir, file || "");
    if (!file || !fs.existsSync(full)) throw new Error(`Arquivo não encontrado: clients/${client}/${file}`);
    return full;
  };
  const size = (file) => imageSize(need(file));
  need(site.favicon);
  need(site.seo.imagemSocial);
  for (const f of Object.values(site.tema.fontes || {})) if (f.arquivo) need(`assets/fonts/${f.arquivo}`);

  const ctx = {
    site,
    sections,
    size,
    logo(alt, lazy) {
      const { width, height } = size(site.logo.arquivo);
      return `<img src="${attr(site.logo.arquivo)}" alt="${attr(alt)}" width="${width}" height="${height}"${lazy ? ' loading="lazy"' : ""}>`;
    },
    /** foto = { arquivo, alt, foco?, menor? } */
    image(foto, { eager = false, sizes } = {}) {
      if (!foto?.alt) throw new Error(`Foto sem "alt" (descrição): ${foto?.arquivo}`);
      const { width, height } = size(foto.arquivo);
      let responsive = "";
      if (sizes && foto.menor) {
        need(foto.menor);
        responsive = ` srcset="${attr(foto.menor)} ${size(foto.menor).width}w, ${attr(foto.arquivo)} ${width}w" sizes="${attr(sizes)}"`;
      }
      const focus = foto.foco ? ` style="--focus:${attr(foto.foco)}"` : "";
      return `<img src="${attr(foto.arquivo)}"${responsive} alt="${attr(foto.alt)}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${focus}>`;
    },
  };

  const html = `<!DOCTYPE html>
<!-- Arquivo gerado por build.mjs. Não edite aqui: altere clients/${client}/config.js -->
<html lang="pt-BR">
${documentHead(ctx)}
<body>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>

${header(ctx)}

<main id="conteudo">
${sections.map((s) => SECTIONS[s.tipo](ctx, s)).join("\n\n")}
</main>

${footer(ctx)}

${contactDock(ctx)}

${flowDialog(ctx)}
</body>
</html>
`;

  const src = path.join(ROOT, "src");
  let css = themeCss(site.tema);
  for (const f of fs.readdirSync(path.join(src, "css")).sort()) css += fs.readFileSync(path.join(src, "css", f), "utf8");
  const custom = path.join(dir, "custom.css"); // opcional: estilos só deste cliente
  if (fs.existsSync(custom)) css += fs.readFileSync(custom, "utf8");

  const out = path.join(ROOT, "dist", client);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(path.join(out, "css"), { recursive: true });
  fs.cpSync(path.join(src, "js"), path.join(out, "js"), { recursive: true });
  fs.cpSync(path.join(dir, "assets"), path.join(out, "assets"), { recursive: true });
  fs.copyFileSync(path.join(dir, "config.js"), path.join(out, "js", "config.js"));
  fs.writeFileSync(path.join(out, "css", "style.css"), css);
  fs.writeFileSync(path.join(out, "index.html"), html);
  console.log(`✔ ${client} -> dist/${client}/`);
  if (!site.url) console.log('  aviso: preencha "url" no config.js depois de ter o domínio (prévia de link no WhatsApp).');
}

// Servidor só para testes no seu computador. Para ver uma alteração: Ctrl+C e rode de novo.
function serve(client, port = 8000) {
  const out = path.join(ROOT, "dist", client);
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp",
    ".jpg": "image/jpeg", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
  http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    let file = path.join(out, path.normalize(url));
    if (url.endsWith("/")) file = path.join(file, "index.html");
    fs.readFile(file, (error, data) => {
      res.writeHead(error ? 404 : 200, { "content-type": types[path.extname(file)] || "application/octet-stream", "cache-control": "no-store" });
      res.end(error ? "Não encontrado" : data);
    });
  }).listen(port, () => console.log(`Abra http://localhost:${port}  (Ctrl+C para parar)`));
}

const arg = process.argv[2];
const clients = arg === "--todos" ? fs.readdirSync(path.join(ROOT, "clients")) : [arg];
if (!arg) {
  console.log(`Uso: node build.mjs <cliente> | --todos\nClientes: ${fs.readdirSync(path.join(ROOT, "clients")).join(", ")}`);
  process.exit(1);
}
try {
  for (const client of clients) await build(client);
  if (process.argv.includes("--servir")) serve(clients[0]);
} catch (error) {
  console.error(`✖ ${error.message}`);
  process.exit(1);
}

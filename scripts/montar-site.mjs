#!/usr/bin/env node
// Monta a pasta de publicação: node scripts/montar-site.mjs
// 1) gera cada demonstração  2) reúne em site/  3) cria o índice  4) confere o resultado. Sem dependências.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Só entra na publicação o que estiver nesta lista.
const DEMOS = [
  { id: "ceos", nome: "Colégio CEOS", frase: "Curvas, fluxo e azul vibrante", fundo: "#082b83", texto: "#fff", detalhe: "#28d6d0" },
  { id: "elshaday", nome: "Colégio El Shadday", frase: "Constelações, arcos e verde editorial", fundo: "#f4f0d2", texto: "#245d3a", detalhe: "#b52e35" },
  { id: "alternativo", nome: "Colégio Alternativo", frase: "Circuitos, diagonais e alto contraste", fundo: "#a6ce19", texto: "#032b4b", detalhe: "#d9142f" },
];
const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const GERADOR = path.join(RAIZ, "template/template-landing/template-landing");
const SITE = path.join(RAIZ, "site");

fs.rmSync(SITE, { recursive: true, force: true });
for (const { id } of DEMOS) {
  execFileSync(process.execPath, ["build.mjs", id], { cwd: GERADOR, stdio: "inherit" });
  fs.cpSync(path.join(GERADOR, "dist", id), path.join(SITE, id), { recursive: true });
}
fs.writeFileSync(path.join(SITE, ".nojekyll"), "");
fs.writeFileSync(path.join(SITE, "robots.txt"), "User-agent: *\nDisallow: /\n");
fs.writeFileSync(path.join(SITE, "index.html"), `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Demonstrações de sites para escolas</title>
<meta name="description" content="Propostas conceituais, independentes e não oficiais.">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 3 3%22%3E%3Cpath fill=%22%23082b83%22 d=%22M0 0h1v3H0z%22/%3E%3Cpath fill=%22%23347c4c%22 d=%22M1 0h1v3H1z%22/%3E%3Cpath fill=%22%23a6ce19%22 d=%22M2 0h1v3H2z%22/%3E%3C/svg%3E">
<style>
@font-face{font-family:Archivo;src:url(alternativo/assets/fonts/archivo.woff2) format("woff2");font-weight:400 900;font-stretch:62% 125%;font-display:swap}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;flex-direction:column;font:400 1.0625rem/1.5 Archivo,system-ui,sans-serif;background:#fff;color:#14202b}
header,footer{padding:clamp(24px,4vw,48px) clamp(20px,5vw,72px)}h1{margin:0 0 12px;font-size:clamp(2.2rem,5.4vw,4.4rem);line-height:1;letter-spacing:-.03em;font-weight:800;max-width:13em;text-wrap:balance}p{margin:0}
main{flex:1;display:flex;flex-direction:column}
a{flex:1;min-height:150px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 32px;padding:24px clamp(20px,5vw,72px);background:var(--f);color:var(--t);text-decoration:none;position:relative;transition:padding .45s cubic-bezier(.2,.8,.2,1)}
a b{font-size:clamp(1.9rem,4.8vw,3.8rem);line-height:1;letter-spacing:-.03em;font-weight:800;margin-right:auto}
a::before{content:"";position:absolute;left:0;top:0;bottom:0;width:0;background:var(--d);transition:width .45s cubic-bezier(.2,.8,.2,1)}
a:hover,a:focus-visible{padding-left:clamp(44px,8vw,120px)}a:hover::before,a:focus-visible::before{width:18px}a:focus-visible{outline:4px solid #14202b;outline-offset:-8px}
footer{font-size:.95rem}@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important}}
</style>
</head>
<body>
<header><h1>Três escolas, três sites sob medida</h1><p>Demonstrações conceituais — propostas independentes, não oficiais.</p></header>
<main>
${DEMOS.map((d) => `<a href="${d.id}/" style="--f:${d.fundo};--t:${d.texto};--d:${d.detalhe}"><b>${d.nome}</b><span>${d.frase}</span></a>`).join("\n")}
</main>
<footer><p>Nenhuma das escolas contratou, aprovou ou utiliza estas páginas.</p></footer>
</body>
</html>
`);

// ===== Conferência: qualquer problema interrompe a publicação =====
const erros = [];
const todos = fs.readdirSync(SITE, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => path.join(f.parentPath ?? f.path, f.name));
for (const arq of todos) {
  const rel = path.relative(SITE, arq).replaceAll("\\", "/");
  if (/joana|whatsapp image|\.(zip|md|jpeg|heic)$/i.test(rel)) erros.push(`${rel}: arquivo que não deveria ser publicado`);
  if (!/\.(html|css|js|svg)$/.test(arq)) continue;
  const txt = fs.readFileSync(arq, "utf8");
  if (/joana/i.test(txt)) erros.push(`${rel}: menciona outro cliente`);
  if (/\(?\b\d{2}\)?\s?9\s?\d{4}[-\s]\d{4}\b/.test(txt)) erros.push(`${rel}: parece conter telefone`);
  const refs = arq.endsWith(".css") ? [...txt.matchAll(/url\(["']?([^"')]+)/g)] : arq.endsWith(".html") ? [...txt.matchAll(/\s(?:href|src)="([^"]*)"/g), ...txt.matchAll(/url\(["']?([^"')]+)/g)] : [];
  for (const [, r] of refs) {
    if (/^(https:|data:)/.test(r)) continue;
    if (r.startsWith("#")) { if (r === "#" || (arq.endsWith(".html") && !txt.includes(`id="${r.slice(1)}"`))) erros.push(`${rel}: âncora sem destino ${r}`); continue; }
    if (r.startsWith("/") || r.startsWith("http:")) { erros.push(`${rel}: caminho absoluto ${r}`); continue; }
    let alvo = path.resolve(path.dirname(arq), r);
    if (r.endsWith("/")) alvo = path.join(alvo, "index.html");
    if (!fs.existsSync(alvo)) erros.push(`${rel}: não encontrado ${r}`);
  }
}
for (const { id } of DEMOS) {
  const h = fs.readFileSync(path.join(SITE, id, "index.html"), "utf8");
  if (!h.includes("Demonstração conceitual — proposta independente, não oficial.")) erros.push(`${id}: falta o aviso de demonstração`);
  if (!h.includes("noindex")) erros.push(`${id}: falta noindex`);
}
if (erros.length) { console.error("✖ Problemas:\n  " + erros.join("\n  ")); process.exit(1); }
console.log(`✔ site/ pronto: ${todos.length} arquivos, ${(todos.reduce((s, f) => s + fs.statSync(f).size, 0) / 1024).toFixed(0)} KB`);

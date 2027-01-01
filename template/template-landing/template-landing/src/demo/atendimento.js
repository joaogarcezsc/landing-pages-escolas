// Atendimento personalizado: etapas, validação, conferência e mensagem. Nada é armazenado nem enviado a terceiros.
(function () {
  const janela = document.querySelector(".atd"), fonte = document.getElementById("atd-dados");
  if (!janela || !fonte || typeof janela.showModal !== "function") return;
  const D = JSON.parse(fonte.textContent);
  const $ = (s) => janela.querySelector(s), $$ = (s) => [...janela.querySelectorAll(s)];
  const form = $("form"), volta = $("[data-volta]"), segue = $("[data-segue]"), envia = $("[data-envia],[data-copia]");
  let fluxo = null, i = 0, direto = false;

  // ----- datas no fuso da escola -----
  const fuso = D.horario?.fuso || "America/Maceio";
  function agora() {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: fuso, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return { dia: `${p.year}-${p.month}-${p.day}`, hora: `${p.hour}:${p.minute}` };
  }
  const data = (iso) => { const [a, m, d] = iso.split("-").map(Number); return new Date(a, m - 1, d, 12); };
  const porExtenso = (iso) => data(iso).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });

  // ----- valores e regras -----
  const campos = (passo) => D.passos[passo];
  const entrada = (id) => form.querySelector(`[name="${id}"]`);
  const valor = (c) => (new FormData(form).get(c.id) || "").toString().trim().replace(/[ \t]+/g, " ");
  function problema(c) {
    const v = valor(c), H = D.horario, hoje = agora();
    if (!v) return c.opcional ? "" : c.erro || { data: "Escolha o dia.", hora: "Escolha o horário." }[c.tipo];
    if (c.minimo && v.length < c.minimo) return c.erro;
    if (c.tipo === "data") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return "Confira o dia escolhido.";
      if (v < hoje.dia) return "Esse dia já passou. Escolha hoje ou um dia à frente.";
      if (data(v) - data(hoje.dia) > 366 * 864e5) return "Escolha um dia nos próximos 12 meses.";
      if (H && !H.dias.includes(data(v).getDay())) return H.erroDia;
    }
    if (c.tipo === "hora") {
      if (H && !H.periodos.some(([a, b]) => v >= a && v <= b)) return H.erroHora;
      if (entrada("data")?.value === hoje.dia && v <= hoje.hora) return "Esse horário já passou. Escolha um mais tarde ou outro dia.";
    }
    return "";
  }
  function marcar(c, msg) {
    document.getElementById(`erro-${c.id}`).textContent = msg;
    form.querySelectorAll(`[name="${c.id}"]`).forEach((e) => msg ? e.setAttribute("aria-invalid", "true") : e.removeAttribute("aria-invalid"));
  }
  /** Confere um passo; mostra todos os erros e leva o foco ao primeiro. */
  function conferir(passo) {
    let primeiro = null;
    for (const c of campos(passo)) { const m = problema(c); marcar(c, m); if (m && !primeiro) primeiro = c; }
    if (primeiro) entrada(primeiro.id).focus();
    return !primeiro;
  }
  function conferirTudo() {
    const f = D.fluxos[fluxo].passos;
    const n = f.findIndex((p) => campos(p).some(problema));
    if (n < 0) return true;
    mostrar(n); conferir(f[n]);
    return false;
  }

  // ----- mensagem -----
  function textos() {
    const r = {};
    for (const p of D.fluxos[fluxo].passos) for (const c of campos(p)) {
      const v = valor(c);
      r[c.id] = c.tipo === "data" && v ? porExtenso(v) : v;
      const op = form.querySelector(`[name="${c.id}"]:checked`);
      if (op) r[`${c.id}.titulo`] = op.dataset.titulo;
    }
    return r;
  }
  const trocar = (s, r) => s.replace(/\{([\w.]+)\}/g, (_, k) => r[k] ?? "");
  function mensagem() {
    const r = textos();
    return D.fluxos[fluxo].mensagem
      .filter((l) => !/\{/.test(l) || [...l.matchAll(/\{([\w.]+)\}/g)].every(([, k]) => r[k])) // linha de resposta opcional vazia some
      .map((l) => trocar(l, r)).join("\n").trim();
  }

  // ----- telas -----
  const lista = () => (fluxo ? [...D.fluxos[fluxo].passos, "resumo"] : ["menu"]);
  function resumo() {
    const r = textos(), dl = $(".atd__res");
    dl.replaceChildren();
    D.fluxos[fluxo].passos.forEach((p, n) => campos(p).forEach((c) => {
      if (!r[c.id]) return;
      const linha = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"), b = document.createElement("button");
      dt.textContent = c.resumo;
      dd.textContent = c.formato ? trocar(c.formato, r) : r[c.id];
      b.type = "button"; b.textContent = "Alterar"; b.setAttribute("aria-label", `Alterar ${c.resumo.toLowerCase()}`);
      b.addEventListener("click", () => mostrar(n));
      linha.append(dt, dd, b); dl.append(linha);
    }));
    const m = mensagem();
    $(".atd__msg").textContent = m;
    $(".atd__aviso").textContent = D.fluxos[fluxo].aviso;
    if (D.numero) envia.href = `https://wa.me/${D.numero}?text=${encodeURIComponent(m)}`;
  }
  function mostrar(n, foco = true) {
    i = n;
    const l = lista(), passo = l[i], fim = passo === "resumo";
    if (fim) resumo();
    $$("[data-passo]").forEach((f) => { f.hidden = f.dataset.passo !== passo; });
    $(".atd__nome").textContent = fluxo ? D.fluxos[fluxo].titulo : "Atendimento personalizado";
    $(".atd__cont").textContent = fluxo ? `Etapa ${i + 1} de ${l.length}` : "Leva menos de um minuto";
    $(".atd__prog").replaceChildren(...Array.from({ length: fluxo ? l.length : 4 }, (_, k) => { const li = document.createElement("li"); li.className = fluxo ? (k < i ? "feito" : k === i ? "atual" : "") : ""; return li; }));
    janela.style.setProperty("--prog", fluxo ? (i + 1) / l.length : 0);
    janela.dataset.tela = passo;
    volta.hidden = !fluxo || (direto && i === 0);
    segue.hidden = !fluxo || fim;
    envia.hidden = !fim;
    $(".atd__pe").hidden = !fluxo;
    $(".atd__corpo").scrollTop = 0;
    if (foco) $(`[data-passo="${passo}"] legend`).focus({ preventScroll: true });
  }
  function abrir(f) {
    fluxo = D.fluxos[f] ? f : null;
    direto = !!fluxo;
    form.querySelectorAll('[type="date"]').forEach((e) => { e.min = agora().dia; });
    Object.values(D.passos).flat().forEach((c) => marcar(c, ""));
    mostrar(0, false);
    janela.showModal();
    $(`[data-passo="${lista()[0]}"] legend`).focus({ preventScroll: true });
    document.documentElement.style.overflow = "hidden";
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-atd]");
    if (b) { e.preventDefault(); abrir(b.dataset.atd); }
  });
  $$("[data-fluxo]").forEach((b) => b.addEventListener("click", () => { fluxo = b.dataset.fluxo; mostrar(0); }));
  form.addEventListener("submit", (e) => { e.preventDefault(); const p = lista()[i]; if (fluxo && p !== "resumo" && conferir(p)) mostrar(i + 1); });
  form.addEventListener("input", (e) => { const c = Object.values(D.passos).flat().find((x) => x.id === e.target.name); if (c) marcar(c, ""); });
  volta.addEventListener("click", () => { if (i > 0) mostrar(i - 1); else { fluxo = null; mostrar(0); } });
  envia.addEventListener("click", async (e) => {
    // confere de novo no envio: o dia ou o horário podem ter vencido
    if (!conferirTudo()) return e.preventDefault();
    resumo();
    if (D.numero) return;
    const s = envia.querySelector("span");
    try { await navigator.clipboard.writeText(mensagem()); s.textContent = "Mensagem copiada"; }
    catch { getSelection().selectAllChildren($(".atd__msg")); s.textContent = "Texto selecionado: copie"; }
    setTimeout(() => { s.textContent = "Copiar mensagem"; }, 2600);
  });
  janela.addEventListener("click", (e) => { if (e.target === janela || e.target.closest("[data-fechar]")) janela.close(); });
  janela.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
})();

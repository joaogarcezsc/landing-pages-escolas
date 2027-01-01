// Comportamento comum das páginas sob medida: menu, entradas, rolagem, ponteiro e prévia do WhatsApp.
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menu
  const topo = $(".topo"), menu = $(".menu"), hamb = $(".hamb");
  const abrir = (v) => { menu.classList.toggle("aberto", v); hamb.setAttribute("aria-expanded", String(v)); };
  hamb.addEventListener("click", () => abrir(!menu.classList.contains("aberto")));
  menu.addEventListener("click", (e) => e.target.closest("a") && abrir(false));
  document.addEventListener("click", (e) => topo.contains(e.target) || abrir(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("aberto")) { abrir(false); hamb.focus(); }
  });

  // Seção atual no menu
  const links = new Map($$(".menu a").map((a) => [a.hash.slice(1), a]));
  const atual = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a, id) => id === e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }), { rootMargin: "-45% 0px -50%" });
  $$("main section[id]").forEach((s) => atual.observe(s));

  // Entradas. Ao terminar, a classe sai para não disputar com os efeitos de hover.
  const entra = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    entra.unobserve(e.target);
    e.target.classList.add("in");
    if (e.target.classList.contains("rv")) setTimeout(() => e.target.classList.remove("rv"), 2200);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".rv,.tit,[data-in]").forEach((el) => entra.observe(el));

  // Animações contínuas param fora da tela
  const pausa = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("parado", !e.isIntersecting)), { rootMargin: "80px" });
  $$("main>section,main>div").forEach((s) => pausa.observe(s));

  // Rolagem: progresso (--p, de 0 a 1) e parallax (--py)
  const prog = $$("[data-prog]"), px = calmo ? [] : $$("[data-px]"), fixo = $(".fixo"), fim = $("#contato");
  let pedido = 0;
  function rolar() {
    pedido = 0;
    const h = innerHeight;
    topo.classList.toggle("rolou", scrollY > 40);
    if (fixo) fixo.classList.toggle("vis", scrollY > h * 0.7 && fim.getBoundingClientRect().top > h * 0.6);
    const medidas = prog.map((el) => el.getBoundingClientRect());
    const medPx = px.map((el) => el.parentElement.getBoundingClientRect());
    prog.forEach((el, i) => {
      const r = medidas[i];
      if (r.top > h * 1.2 || r.bottom < -h * 0.2) return;
      el.style.setProperty("--p", Math.min(1, Math.max(0, (h * 0.85 - r.top) / (r.height + h * 0.3))).toFixed(3));
    });
    px.forEach((el, i) => {
      const r = medPx[i];
      if (r.top > h || r.bottom < 0) return;
      el.style.setProperty("--py", ((r.top + r.height / 2 - h / 2) * -el.dataset.px).toFixed(1) + "px");
    });
  }
  const pede = () => { pedido ||= requestAnimationFrame(rolar); };
  if (calmo) prog.forEach((el) => { el.style.setProperty("--p", 1); el.removeAttribute("data-prog"); });
  if (calmo) prog.length = 0;
  addEventListener("scroll", pede, { passive: true });
  addEventListener("resize", pede);
  rolar();

  // Ponteiro: --mx/--my de -1 a 1 dentro de [data-ponteiro]
  if (!calmo && matchMedia("(hover: hover)").matches) {
    $$("[data-ponteiro]").forEach((el) => {
      let q = 0;
      el.addEventListener("pointermove", (e) => {
        if (q) return;
        q = requestAnimationFrame(() => {
          q = 0;
          const r = el.getBoundingClientRect();
          el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        });
      });
      el.addEventListener("pointerleave", () => { el.style.setProperty("--mx", 0); el.style.setProperty("--my", 0); });
    });
  }

  // Prévia do WhatsApp (só existe enquanto não há número confirmado)
  const janela = $(".zapj");
  if (janela) {
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-zap]")) janela.showModal();
      else if (e.target === janela || e.target.closest("[data-fechar]")) janela.close();
    });
  }
  window.LP_OK = true;
})();

// Menu do topo: abre/fecha no celular e encolhe ao rolar.
(window.LP ||= {}).initNavigation = function () {
  const header = document.querySelector(".top");
  if (!header) return;
  const burger = header.querySelector(".burger");
  const nav = header.querySelector(".nav");
  const toggle = (open) => {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => toggle(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) toggle(false); });
  document.addEventListener("click", (e) => { if (!header.contains(e.target)) toggle(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });

  // o cabeçalho encolhe quando o topo da página sai da tela
  const sentinel = document.createElement("div");
  sentinel.style.cssText = "position:absolute;top:0;height:60px;width:1px";
  document.body.prepend(sentinel);
  new IntersectionObserver(([entry]) => header.classList.toggle("is-scrolled", !entry.isIntersecting)).observe(sentinel);
};

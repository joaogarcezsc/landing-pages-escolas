// Botão fixo de contato com menu de opções. Sem JavaScript, o botão abre o WhatsApp.
(window.LP ||= {}).initContactMenu = function () {
  const button = document.querySelector("[data-contact]");
  const menu = document.getElementById("contact-menu");
  if (!button || !menu) return;
  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
  };
  button.setAttribute("role", "button");
  button.setAttribute("aria-controls", menu.id);
  toggle(false);

  button.addEventListener("click", (e) => { e.preventDefault(); toggle(menu.hidden); });
  button.addEventListener("keydown", (e) => { if (e.key === " ") { e.preventDefault(); button.click(); } });
  menu.addEventListener("click", (e) => { if (e.target.closest("a, button")) toggle(false); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".contact")) toggle(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { toggle(false); button.focus(); }
  });
};

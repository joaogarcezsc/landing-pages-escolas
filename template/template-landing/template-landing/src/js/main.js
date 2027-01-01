// Liga os módulos. Cada um se desliga sozinho se a página não tiver o elemento.
(function (LP, config) {
  LP.initNavigation();
  LP.initContactMenu();
  const openFlow = LP.initForms(config);
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-flow]");
    if (!trigger) return;
    if (openFlow) openFlow(trigger.dataset.flow);
    else window.open(`https://wa.me/${config.contato.whatsapp}`, "_blank", "noopener");
  });
})(window.LP, window.SITE_CONFIG);

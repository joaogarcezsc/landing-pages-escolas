// Formulários em etapas. Não conhece nenhum negócio: tudo vem de config.fluxos e config.etapas.
(window.LP ||= {}).initForms = function (config) {
  const dialog = document.querySelector(".flow");
  if (!dialog || typeof dialog.showModal !== "function") return null;

  const form = dialog.querySelector("form");
  const $ = (s) => dialog.querySelector(s);
  const error = $(".error");
  const back = $("[data-back]");
  const next = $("[data-next]");
  const send = $("[data-send]");
  let flow;
  let index = 0;

  const stepIds = () => [...flow.etapas, "summary"];
  const flowSteps = () => flow.etapas.map((id) => ({ id, ...config.etapas[id] }));

  function readData() {
    const data = {};
    const values = new FormData(form);
    for (const step of flowSteps()) {
      const names = step.tipo === "dataHora" ? ["date", "time"] : [step.id];
      for (const name of names) data[name] = (values.get(name) || "").toString().trim();
      if (step.tipo === "opcoes") {
        data[`${step.id}.tag`] = form.querySelector(`[name="${step.id}"]:checked`)?.dataset.tag || "";
      }
    }
    return data;
  }

  function clearError() {
    error.textContent = "";
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  }

  function showError([field, message]) {
    error.textContent = message;
    const input = form.querySelector(`[name="${field}"]`);
    input.setAttribute("aria-invalid", "true");
    input.focus({ preventScroll: true });
    error.scrollIntoView({ block: "nearest" });
  }

  /** Confere todas as etapas até `limit`; volta à primeira com problema. */
  function validateUntil(limit) {
    const data = readData();
    for (let i = 0; i <= limit; i++) {
      const step = flowSteps()[i];
      const problem = step && LP.validateStep(step, data, config.horario);
      if (problem) {
        if (i !== index) render(i);
        showError(problem);
        return false;
      }
    }
    return true;
  }

  function renderSummary() {
    const data = readData();
    $(".summary").replaceChildren(...LP.summaryRows(flowSteps(), data).map(([label, value]) => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      row.append(dt, dd);
      return row;
    }));
    $(".flow__disclaimer").textContent = flow.aviso;
    send.href = LP.whatsappLink(config.contato.whatsapp, flow.mensagem, flowSteps(), data);
  }

  function render(i, moveFocus = true) {
    index = i;
    clearError();
    const ids = stepIds();
    const current = ids[index];
    const isSummary = current === "summary";
    form.querySelectorAll("[data-step]").forEach((el) => { el.hidden = el.dataset.step !== current; });
    $(".flow__count").textContent = `Etapa ${index + 1} de ${ids.length}`;
    $(".flow__bar i").style.width = `${((index + 1) / ids.length) * 100}%`;
    back.hidden = index === 0;
    next.hidden = isSummary;
    send.hidden = !isSummary;
    if (isSummary) renderSummary();
    $(".flow__body").scrollTop = 0;
    if (moveFocus) $(`[data-step="${current}"] legend`).focus();
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (stepIds()[index] !== "summary" && validateUntil(index)) render(index + 1);
  });
  back.addEventListener("click", () => render(index - 1));
  form.addEventListener("input", clearError);
  send.addEventListener("click", (e) => {
    // revalida no momento do envio: a data ou o horário podem ter vencido
    if (!validateUntil(flow.etapas.length - 1)) return e.preventDefault();
    renderSummary();
  });
  $(".flow__close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { document.documentElement.style.overflow = ""; });

  return function open(name) {
    flow = config.fluxos[name];
    $("#flow-title").textContent = flow.titulo;
    const date = form.querySelector('[name="date"]');
    if (date) date.min = LP.dates.now(config.horario.fuso).date;
    render(0, false);
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
  };
};

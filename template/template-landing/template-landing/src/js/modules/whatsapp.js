// Monta o resumo e a mensagem a partir das etapas definidas no config.
(function (LP) {
  const fill = (template, values) =>
    template.replace(/\{([\w.]+)\}/g, (all, key) => (key in values ? values[key] : all));

  function placeholders(steps, data) {
    const values = {};
    for (const step of steps) {
      if (step.tipo === "dataHora") {
        values.date = LP.dates.formatDate(data.date);
        values.time = data.time;
        continue;
      }
      const value = data[step.id];
      values[step.id] = step.linhaNaMensagem ? (value ? fill(step.linhaNaMensagem, { [step.id]: value }) : "") : value;
      values[`${step.id}.tag`] = data[`${step.id}.tag`] || "";
    }
    return values;
  }

  LP.summaryRows = (steps, data) =>
    steps.flatMap((step) => {
      if (step.tipo === "dataHora") {
        return [[step.resumoData, LP.dates.formatDate(data.date)], [step.resumoHora, data.time]];
      }
      const value = data[step.id] || step.vazio || "";
      const text = step.formatoResumo ? fill(step.formatoResumo, { value, tag: data[`${step.id}.tag`] }) : value;
      return [[step.resumo, text]];
    });

  LP.whatsappLink = (number, template, steps, data) =>
    `https://wa.me/${number}?text=${encodeURIComponent(fill(template, placeholders(steps, data)))}`;
})((window.LP ||= {}));

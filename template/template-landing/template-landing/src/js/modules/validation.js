// Datas, horários e regras de cada tipo de etapa. Cada regra devolve [campo, mensagem] ou null.
(function (LP) {
  function now(timeZone) {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", {
        timeZone, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      }).formatToParts(new Date()).map((p) => [p.type, p.value])
    );
    return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` };
  }

  function parseDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d, 12);
  }

  const formatDate = (iso) =>
    parseDate(iso).toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });

  const rules = {
    texto: (value, step) => (value.length < (step.minimo || 2) ? [step.id, step.erro] : null),
    opcoes: (value, step) => (!value ? [step.id, step.erro] : null),
    textoLongo: () => null,
    dataHora(_, step, { data, hours }) {
      const { date, time } = data;
      const today = now(hours.fuso);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return ["date", "Escolha a data desejada."];
      if (date < today.date) return ["date", "Essa data já passou. Escolha hoje ou um dia à frente."];
      if (!hours.dias.includes(parseDate(date).getDay())) return ["date", hours.erroDia];
      if (!/^\d{2}:\d{2}/.test(time)) return ["time", "Escolha o horário desejado."];
      if (!hours.periodos.some(([open, close]) => time >= open && time <= close)) return ["time", hours.erroHora];
      if (date === today.date && time <= today.time) return ["time", "Esse horário já passou. Escolha um mais tarde ou outro dia."];
      return null;
    },
  };

  LP.dates = { now, formatDate };
  LP.validateStep = (step, data, hours) => rules[step.tipo](data[step.id], step, { data, hours });
})((window.LP ||= {}));

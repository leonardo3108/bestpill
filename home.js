function renderHome() {
  const hoje = new Date();
  const dataStr = hoje.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  const hojeKey = hoje.toISOString().slice(0, 10);

  const tomadosHoje = new Set(
    App.historico
      .filter(h => h.data === hojeKey && h.tomado)
      .map(h => h.medId + '_' + h.horario)
  );

  const meds = App.medicamentos;
  const total = meds.reduce((acc, m) => acc + m.horarios.length, 0);
  const tomados = tomadosHoje.size;

  let cardsHtml = '';
  if (meds.length === 0) {
    cardsHtml = `
      <div class="empty-state">
        <i class="ti ti-pill-off"></i>
        <p>Nenhum remédio cadastrado ainda.</p>
      </div>`;
  } else {
    meds.forEach(med => {
      med.horarios.forEach(horario => {
        const key = med.id + '_' + horario;
        const tomado = tomadosHoje.has(key);
        cardsHtml += `
        <div class="med-card">
          <div class="med-icon"><i class="ti ti-pill"></i></div>
          <div class="med-info">
            <div class="med-name">${med.nome}${med.dose ? `<span class="med-dose-inline"> ${med.dose}</span>` : ''}</div>
            <div class="med-dose">${[med.quantidade, med.forma, med.instrucao].filter(Boolean).join(' · ')}</div>
            <div class="med-horarios"><i class="ti ti-clock" style="font-size:11px"></i> ${horario}</div>
          </div>
          <button class="med-check ${tomado ? 'tomado' : ''}"
            onclick="toggleTomado('${med.id}', '${horario}', '${hojeKey}')">
            ${tomado ? '<i class="ti ti-check"></i>' : ''}
          </button>
        </div>`;
      });
    });
  }

  return `
  <div class="header">
    <div class="header-row">
      <h1><i class="ti ti-pill" style="font-size:20px;margin-right:6px"></i>Best Pill</h1>
    </div>
    <p>${dataStr}</p>
  </div>

  <div class="section">
    <div class="section-title"><i class="ti ti-check"></i>Hoje — ${tomados}/${total} tomados</div>
    ${cardsHtml}
  </div>

  ${bottomNav('home')}`;
}

function toggleTomado(medId, horario, data) {
  const key = medId + '_' + horario;
  const idx = App.historico.findIndex(h => h.data === data && h.medId === medId && h.horario === horario);
  if (idx >= 0) {
    App.historico[idx].tomado = !App.historico[idx].tomado;
    if (!App.historico[idx].tomado) App.historico[idx].hora = null;
    else App.historico[idx].hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  } else {
    App.historico.push({
      medId, horario, data, tomado: true,
      hora: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      nome: App.medicamentos.find(m => m.id === medId)?.nome || ''
    });
  }
  App.salvarHistorico();
  App.render();
}

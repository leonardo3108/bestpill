function renderHistorico() {
  const porData = {};
  App.historico
    .filter(h => h.tomado)
    .forEach(h => {
      if (!porData[h.data]) porData[h.data] = [];
      porData[h.data].push(h);
    });

  const datas = Object.keys(porData).sort((a, b) => b.localeCompare(a));

  let html = '';
  if (datas.length === 0) {
    html = `
      <div class="empty-state">
        <i class="ti ti-history"></i>
        <p>Nenhum registro ainda.<br>Marque seus remédios na aba Hoje.</p>
      </div>`;
  } else {
    datas.forEach(data => {
      const [ano, mes, dia] = data.split('-');
      const label = new Date(ano, mes - 1, dia).toLocaleDateString('pt-BR', {
        weekday: 'short', day: 'numeric', month: 'short'
      });
      html += `<div class="section-title" style="font-size:14px;color:#8e8e93;padding:0.75rem 1rem 0.25rem;border:none">${label}</div>`;
      porData[data].forEach(h => {
        html += `
        <div class="hist-item" style="padding-left:1rem;padding-right:1rem">
          <div class="hist-dot"></div>
          <div class="hist-info">
            <div class="hist-nome">${h.nome}</div>
            <div class="hist-hora">Previsto: ${h.horario} · Tomado: ${h.hora || '—'}</div>
          </div>
          <span class="hist-badge">Tomado</span>
        </div>`;
      });
    });
  }

  return `
  <div class="header">
    <div class="header-row">
      <h1>Histórico</h1>
    </div>
    <p>${App.historico.filter(h => h.tomado).length} registro${App.historico.filter(h => h.tomado).length !== 1 ? 's' : ''}</p>
  </div>

  <div class="section" style="padding:0">
    ${html}
  </div>

  ${bottomNav('historico')}`;
}

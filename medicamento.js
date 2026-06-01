function renderMedicamentos() {
  let lista = '';
  if (App.medicamentos.length === 0) {
    lista = `
      <div class="empty-state">
        <i class="ti ti-pill-off"></i>
        <p>Nenhum remédio cadastrado ainda.</p>
      </div>`;
  } else {
    App.medicamentos.forEach(med => {
      lista += `
      <div class="med-card">
        <div class="med-icon"><i class="ti ti-pill"></i></div>
        <div class="med-info">
          <div class="med-name">${med.nome}</div>
          <div class="med-dose">${med.dose}</div>
          <div class="med-horarios"><i class="ti ti-clock" style="font-size:11px"></i> ${med.horarios.join(', ')}</div>
        </div>
        <button onclick="abrirModalMed('${med.id}')" style="border:none;background:none;cursor:pointer;color:#8e8e93;padding:4px">
          <i class="ti ti-pencil" style="font-size:20px"></i>
        </button>
        <button onclick="excluirMed('${med.id}')" style="border:none;background:none;cursor:pointer;color:#c0392b;padding:4px">
          <i class="ti ti-trash" style="font-size:20px"></i>
        </button>
      </div>`;
    });
  }

  return `
  <div class="header">
    <div class="header-row">
      <h1>Remédios</h1>
    </div>
    <p>${App.medicamentos.length} cadastrado${App.medicamentos.length !== 1 ? 's' : ''}</p>
  </div>

  <div class="section">
    ${lista}
  </div>

  <div class="section">
    <button class="btn-primary" onclick="abrirModalMed()">
      <i class="ti ti-plus"></i> Adicionar remédio
    </button>
  </div>

  ${bottomNav('medicamentos')}`;
}

function abrirModalMed(id) {
  const med = id ? App.medicamentos.find(m => m.id === id) : null;

  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
  <div class="modal">
    <div class="modal-title">${med ? 'Editar remédio' : 'Novo remédio'}</div>
    <div class="field">
      <label>Nome</label>
      <input id="med-nome" type="text" placeholder="Ex: Losartana" value="${med ? med.nome : ''}">
    </div>
    <div class="field">
      <label>Dose</label>
      <input id="med-dose" type="text" placeholder="Ex: 50mg, 1 comprimido" value="${med ? med.dose : ''}">
    </div>
    <div class="field">
      <label>Horários (separados por vírgula)</label>
      <input id="med-horarios" type="text" placeholder="Ex: 08:00, 20:00" value="${med ? med.horarios.join(', ') : ''}">
    </div>
    <button class="btn-primary" onclick="salvarMed(${med ? `'${med.id}'` : 'null'})">
      <i class="ti ti-check"></i> Salvar
    </button>
    <div style="height:10px"></div>
    <button class="btn-ghost" onclick="this.closest('.modal-overlay').remove()">
      Cancelar
    </button>
  </div>`;
  document.getElementById('app').appendChild(overlay);
  document.getElementById('med-nome').focus();
}

function salvarMed(id) {
  const nome = document.getElementById('med-nome').value.trim();
  const dose = document.getElementById('med-dose').value.trim();
  const horariosRaw = document.getElementById('med-horarios').value.trim();

  if (!nome || !horariosRaw) return;

  const horarios = horariosRaw.split(',').map(h => h.trim()).filter(Boolean);

  if (id) {
    const idx = App.medicamentos.findIndex(m => m.id === id);
    if (idx >= 0) App.medicamentos[idx] = { id, nome, dose, horarios };
  } else {
    App.medicamentos.push({ id: Date.now().toString(), nome, dose, horarios });
  }

  App.salvarMedicamentos();
  document.querySelector('.modal-overlay')?.remove();
  App.render();
}

function excluirMed(id) {
  if (!confirm('Excluir este remédio?')) return;
  App.medicamentos = App.medicamentos.filter(m => m.id !== id);
  App.salvarMedicamentos();
  App.render();
}

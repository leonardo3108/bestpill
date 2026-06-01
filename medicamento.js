const FORMAS = [
  'Comprimido', 'Cápsula', 'Gota', 'Xarope', 'Pomada', 'Injeção', 'Adesivo', 'Outra'
];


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
          <div class="med-name">${med.nome}${med.dose ? `<span class="med-dose-inline"> ${med.dose}</span>` : ''}</div>
          <div class="med-dose">${[med.quantidade, med.forma, med.instrucao].filter(Boolean).join(' · ')}</div>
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

  const formaOptions = FORMAS.map(f =>
    `<option value="${f}" ${med?.forma === f ? 'selected' : ''}>${f}</option>`
  ).join('');


  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
  <div class="modal">
    <div class="modal-title">${med ? 'Editar remédio' : 'Novo remédio'}</div>
    <div class="field">
      <label>Nome</label>
      <input id="med-nome" type="text" placeholder="Ex: Losartana" value="${med ? med.nome : ''}">
    </div>
    <div class="field-row" style="align-items:flex-start">
      <div class="field" style="flex:1">
        <label>Similares</label>
        <input id="med-similares" type="text" placeholder="Ex: Losartec, Corus" value="${med?.similares || ''}">
      </div>
      <div style="flex:0;white-space:nowrap;padding-top:21px">
        <label style="display:flex;align-items:center;gap:6px;cursor:pointer;padding:10px 12px;background:#f5f5f7;border-radius:10px;border:1.5px solid #e0e0e5;height:42px">
          <input id="med-generico" type="checkbox" ${med?.generico ? 'checked' : ''} style="accent-color:#c0392b;width:16px;height:16px">
          Genérico
        </label>
      </div>
    </div>
    <div class="field">
      <label>Dose</label>
      <input id="med-dose" type="text" placeholder="Ex: 50mg" value="${med ? med.dose : ''}">
    </div>
    <div class="field-row">
      <div class="field" style="flex:1">
        <label>Quantidade</label>
        <input id="med-quantidade" type="text" placeholder="Ex: 1, 2" value="${med?.quantidade || ''}">
      </div>
      <div class="field" style="flex:1">
        <label>Forma</label>
        <select id="med-forma">
          <option value="">— selecione —</option>
          ${formaOptions}
        </select>
      </div>
    </div>
    <div class="field">
      <label>Horários (separados por vírgula)</label>
      <input id="med-horarios" type="text" placeholder="Ex: 08:00, 20:00" value="${med ? med.horarios.join(', ') : ''}">
    </div>
    <div class="field">
      <label>Instrução</label>
      <input id="med-instrucao" type="text" placeholder="Ex: Com refeição, Ao deitar, Em jejum" value="${med?.instrucao || ''}">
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
  const similares = document.getElementById('med-similares').value.trim();
  const generico = document.getElementById('med-generico').checked;
  const dose = document.getElementById('med-dose').value.trim();
  const quantidade = document.getElementById('med-quantidade').value.trim();
  const forma = document.getElementById('med-forma').value;
  const instrucao = document.getElementById('med-instrucao').value.trim();
  const horariosRaw = document.getElementById('med-horarios').value.trim();

  if (!nome || !horariosRaw) return;

  const horarios = horariosRaw.split(',').map(h => h.trim()).filter(Boolean);

  if (id) {
    const idx = App.medicamentos.findIndex(m => m.id === id);
    if (idx >= 0) App.medicamentos[idx] = { id, nome, similares, generico, dose, quantidade, forma, instrucao, horarios };
  } else {
    App.medicamentos.push({ id: Date.now().toString(), nome, similares, generico, dose, quantidade, forma, instrucao, horarios });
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

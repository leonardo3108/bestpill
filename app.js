// ── Estado global ──
const App = {
  pagina: 'home',
  medicamentos: JSON.parse(localStorage.getItem('bp_medicamentos') || '[]'),
  historico: JSON.parse(localStorage.getItem('bp_historico') || '[]'),

  salvarMedicamentos() {
    localStorage.setItem('bp_medicamentos', JSON.stringify(this.medicamentos));
  },

  salvarHistorico() {
    localStorage.setItem('bp_historico', JSON.stringify(this.historico));
  },

  navegar(pagina) {
    this.pagina = pagina;
    this.render();
  },

  render() {
    const app = document.getElementById('app');
    switch (this.pagina) {
      case 'home':      app.innerHTML = renderHome();      break;
      case 'medicamentos': app.innerHTML = renderMedicamentos(); break;
      case 'historico': app.innerHTML = renderHistorico(); break;
    }
    bindNav();
  }
};

function bindNav() {
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => App.navegar(btn.dataset.page));
  });
}

function bottomNav(ativa) {
  return `
  <nav class="bottom-nav">
    <button class="nav-item ${ativa === 'home' ? 'active' : ''}" data-page="home">
      <i class="ti ti-home"></i>Hoje
    </button>
    <button class="nav-item ${ativa === 'medicamentos' ? 'active' : ''}" data-page="medicamentos">
      <i class="ti ti-pill"></i>Remédios
    </button>
    <button class="nav-item ${ativa === 'historico' ? 'active' : ''}" data-page="historico">
      <i class="ti ti-history"></i>Histórico
    </button>
  </nav>
  <div class="nav-spacer"></div>`;
}

document.addEventListener('DOMContentLoaded', () => App.render());

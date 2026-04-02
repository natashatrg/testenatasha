// HRBP Career Tracker - app.js

// ============ DATA ============

const SENIORITY = [
  { level: "pleno", label: "BP Pleno", escopo: "Área ou unidade específica", impacto: "Operacional qualificado", autonomia: "Moderada", complexidade: "Problemas estruturados e recorrentes", papel: "Executor analítico e parceiro local" },
  { level: "senior", label: "BP Sênior", escopo: "Múltiplas equipes ou projetos transversais", impacto: "Tático-estratégico", autonomia: "Alta", complexidade: "Problemas ambíguos e multifatoriais", papel: "Consultor estratégico da área" },
  { level: "especialista", label: "BP Especialista", escopo: "Organização ou temas corporativos", impacto: "Sistêmico e transformacional", autonomia: "Muito alta", complexidade: "Problemas complexos, inéditos ou de alto risco", papel: "Arquiteto de soluções organizacionais" },
  { level: "gerente", label: "Gerente BP", escopo: "Portfólio de áreas, estratégia de pessoas e equipe de BP", impacto: "Estratégico e institucional", autonomia: "Total (com responsabilidade formal)", complexidade: "Desafios organizacionais críticos e decisões de longo prazo", papel: "Líder de pessoas e guardião da agenda estratégica" }
];

const COMPETENCIAS = [
  { category: "Clientes & Negócio", icon: "🏢", color: "#1A56A0", items: [
    { name: "Conhecimento de Negócio", desc: "Entendimento profundo da área, mercado e estratégia", axis: "Profundidade Técnica", movement: "Vertical", evidence: "Participação ativa em decisões estratégicas",
      levels: { inicial: "Compreende o funcionamento da área atendida, seus indicadores, produtos, clientes e principais desafios.", medio: "Domina a estratégia da área e seu contexto competitivo, conectando decisões de pessoas aos objetivos do negócio.", final: "Atua como referência de negócio para múltiplas áreas, aconselhando lideranças sobre implicações estratégicas." } },
    { name: "Estratégia Organizacional & Workforce Planning", desc: "Planejamento organizacional alinhado ao negócio", axis: "Profundidade Técnica", movement: "Vertical", evidence: "Plano organizacional estruturado",
      levels: { inicial: "Compreende a estrutura organizacional e apoia análises de capacidade, orçamento e dimensionamento de equipes.", medio: "Contribui para reorganizações e planejamento de força de trabalho.", final: "Desenha modelos organizacionais e cenários de workforce alinhados à estratégia corporativa." } },
    { name: "Design de Experiência", desc: "Estrutura jornadas alinhadas à cultura", axis: "Ampliação de Escopo", movement: "Diagonal", evidence: "Jornada implementada com impacto",
      levels: { inicial: "Apoia iniciativas voltadas à experiência de colaboradores e líderes.", medio: "Atua como tradutor entre iniciativas de experiência e o contexto das áreas atendidas.", final: "Referência para líderes na construção de experiências consistentes." } }
  ]},
  { category: "Dados & IA", icon: "📊", color: "#0891B2", items: [
    { name: "People Analytics", desc: "Uso de dados para decisões", axis: "Profundidade Técnica", movement: "Vertical", evidence: "Relatórios com impacto em decisão",
      levels: { inicial: "Interpreta indicadores e dashboards.", medio: "Analisa indicadores de pessoas de forma estruturada, identificando padrões e tendências.", final: "Constrói diagnósticos e análises orientadas por dados para apoiar decisões de liderança." } },
    { name: "IA Aplicada a RH", desc: "Uso estratégico de IA", axis: "Profundidade Técnica", movement: "Vertical", evidence: "Implementação de IA em processos",
      levels: { inicial: "Utiliza ferramentas de IA para contextos individuais (escrever emails, resumir texto).", medio: "Utiliza IA para aumentar produtividade e melhorar entregas operacionais.", final: "Aplica IA em simulações, cenários e previsões de impacto para apoio decisório." } }
  ]},
  { category: "Cultura & Engajamento", icon: "🤝", color: "#7C3AED", items: [
    { name: "Cultura & Engajamento", desc: "Sustentar e traduzir cultura nas áreas, promovendo engajamento", axis: "Expansão de Impacto", movement: "Transversal", evidence: "Evolução de indicadores de clima",
      levels: { inicial: "Apoia a implementação de rituais e iniciativas culturais nas áreas.", medio: "Apoia o desenho e condução de planos de engajamento.", final: "Influencia líderes e decisões organizacionais para sustentar os pilares culturais." } },
    { name: "Diversidade & Inclusão", desc: "Promover diversidade, equidade e pertencimento", axis: "Expansão de Impacto", movement: "Transversal", evidence: "Plano de D&I implementado",
      levels: { inicial: "Apoia práticas inclusivas no dia a dia.", medio: "Fomenta iniciativas estruturais de diversidade e inclusão.", final: "Posiciona o tema como elemento estratégico de negócio." } }
  ]},
  { category: "Competências Core", icon: "⚡", color: "#1E293B", items: [
    { name: "Pensamento Estratégico", desc: "Conectar pessoas, cultura e resultado, buscando o real impacto", axis: "Profundidade Técnica", movement: "Vertical", evidence: "Impacto mensurável em performance",
      levels: { inicial: "Atua considerando o impacto de suas ações na área.", medio: "Relaciona decisões de pessoas à estratégia do negócio.", final: "Prioriza ações de maior impacto e orienta decisões organizacionais." } },
    { name: "Curiosidade Estratégica", desc: "Investigar, antecipar e provocar", axis: "Expansão de Impacto", movement: "Transversal", evidence: "Insights aplicados em decisões",
      levels: { inicial: "Demonstra interesse genuíno em compreender contextos e causas.", medio: "Investiga situações de forma estruturada, antecipando riscos.", final: "Provoca reflexão estratégica em líderes, identificando padrões e oportunidades." } },
    { name: "Resolução de Problemas", desc: "Capacidade analítica e estruturada", axis: "Profundidade Técnica", movement: "Vertical", evidence: "Projetos com impacto organizacional",
      levels: { inicial: "Resolve problemas operacionais com base em análise de dados.", medio: "Resolve problemas buscando a causa raiz.", final: "Lidera a solução de problemas complexos com múltiplos stakeholders." } },
    { name: "Gestão da Mudança", desc: "Conduzir transformação", axis: "Ampliação de Escopo", movement: "Diagonal", evidence: "Mudança implementada com adesão",
      levels: { inicial: "Apoia iniciativas de transformação, facilitando comunicação e adesão das equipes.", medio: "Conduz mudanças estruturais na área, mitigando resistências.", final: "Arquiteta transformações organizacionais garantindo alinhamento estratégico." } },
    { name: "Influência Organizacional", desc: "Capacidade de mobilizar stakeholders", axis: "Expansão de Impacto", movement: "Transversal", evidence: "Patrocínio executivo conquistado",
      levels: { inicial: "Constrói relações de confiança no contexto da área.", medio: "Influência transversal, mobilizando diferentes áreas e níveis.", final: "Obtém patrocínio executivo para agendas estratégicas." } }
  ]},
  { category: "Competências de RH", icon: "🎯", color: "#C05400", items: [
    { name: "Serviços Remuneração e RTS", desc: "Políticas, práticas e ferramentas de remuneração e reconhecimento", axis: "Mobilidade", movement: "Lateral/Vertical", evidence: "Decisões de remuneração alinhadas e comunicadas",
      levels: { inicial: "Compreende políticas e processos, apoiando sua aplicação nas áreas.", medio: "Orienta decisões de remuneração alinhadas ao mercado e à estratégia interna.", final: "Contribui para a definição de diretrizes de recompensa com impacto organizacional." } },
    { name: "Gestão de Talentos", desc: "Atração, desenvolvimento, retenção e sucessão de pessoas", axis: "Mobilidade", movement: "Lateral/Vertical", evidence: "Planos de desenvolvimento e sucessão estruturados",
      levels: { inicial: "Apoia processos de avaliação, desenvolvimento e movimentação de pessoas.", medio: "Orquestra planos de desenvolvimento e sucessão alinhados ao negócio.", final: "Define estratégias de talento e pipelines críticos para sustentabilidade da liderança." } }
  ]}
];

const MOVIMENTOS = [
  { cargo: "BP Pleno", movimento: "Liderar ciclo completo de performance", tipo: "Vertical", desenvolve: "Gestão de talentos + influência", exemplo: "Conduzir calibragem da área" },
  { cargo: "BP Sênior", movimento: "Assumir tema crítico corporativo", tipo: "Vertical", desenvolve: "Impacto sistêmico", exemplo: "Turnover de área estratégica" },
  { cargo: "BP Pleno", movimento: "Atuar temporariamente em Talent", tipo: "Horizontal", desenvolve: "Gestão de talentos", exemplo: "Apoiar sucessão corporativa", highlight: true },
  { cargo: "BP Sênior", movimento: "Rotação em Remuneração", tipo: "Horizontal", desenvolve: "Rewards", exemplo: "Participar do ciclo de PLR", highlight: true },
  { cargo: "BP Especialista", movimento: "Projeto em Cultura", tipo: "Horizontal", desenvolve: "Cultura organizacional", exemplo: "Definir rituais corporativos", highlight: true },
  { cargo: "BP", movimento: "Atuação com área diferente", tipo: "Horizontal", desenvolve: "Novo contexto de negócio", exemplo: "Migrar de Tech para Conteúdo", highlight: true },
  { cargo: "BP Pleno", movimento: "Participar de projeto corporativo", tipo: "Diagonal", desenvolve: "Visão sistêmica", exemplo: "Movimenta Globo" },
  { cargo: "BP Sênior", movimento: "Liderar iniciativa interáreas", tipo: "Diagonal", desenvolve: "Influência organizacional", exemplo: "Coletivo de Cultura do RH" },
  { cargo: "BP Sênior", movimento: "Facilitar fórum executivo", tipo: "Diagonal", desenvolve: "Presença executiva", exemplo: "Comitê de liderança" },
  { cargo: "BP Especialista", movimento: "Projeto com alta liderança", tipo: "Diagonal", desenvolve: "Estratégia de negócio", exemplo: "Transformação cultural sinergia digital e linear" },
  { cargo: "BP Sênior", movimento: "Mentorar BP júnior", tipo: "Transversal", desenvolve: "Liderança informal", exemplo: "Onboarding de novos BPs" },
  { cargo: "BP Sênior", movimento: "Formar outros BPs", tipo: "Transversal", desenvolve: "Disseminação de práticas", exemplo: "Workshops internos" },
  { cargo: "BP Especialista", movimento: "Definir padrões da área", tipo: "Transversal", desenvolve: "Governança", exemplo: "Formalização e equalização de boas práticas" },
  { cargo: "BP", movimento: "Atuar como referência temática", tipo: "Transversal", desenvolve: "Autoridade técnica", exemplo: "Tema de IA em RH" },
  { cargo: "BP", movimento: "Representar RH em comunidades", tipo: "Transversal", desenvolve: "Marca institucional", exemplo: "Eventos externos" }
];

// ============ STATE ============
let currentPage = 'dashboard';
let currentLevel = 'pleno';
let radarChart = null;
let selfRadarChart = null;
let goals = JSON.parse(localStorage.getItem('hrbp_goals') || '[]');
let movLevelFilter = 'all';
let movTypeFilter = 'all';
let axisFilter = 'all';

// ============ NAVIGATION ============
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');
  const navEl = document.querySelector('[data-page="' + page + '"]');
  if (navEl) navEl.classList.add('active');
  currentPage = page;
  const titles = { dashboard: 'Visão Geral', nivel: 'Meu Nível', competencias: 'Competências', movimentos: 'Movimentos de Carreira', plano: 'Meu Plano de Carreira' };
  document.getElementById('pageTitle').textContent = titles[page] || page;
  if (page === 'plano' && !selfRadarChart) initSelfRadar();
  if (page === 'dashboard' && !radarChart) initRadar();
  window.scrollTo(0, 0);
  // close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

// ============ LEVEL ============
function setLevel(level) {
  currentLevel = level;
  const labels = { pleno: 'BP Pleno', senior: 'BP Sênior', especialista: 'BP Especialista', gerente: 'Gerente BP' };
  document.getElementById('topbarLevel').textContent = labels[level] || level;
  document.getElementById('globalLevelSelector').value = level;
}

// ============ RENDER SENIORITY TABLE ============
function renderSeniority(filterLevel) {
  const tbody = document.getElementById('seniorityBody');
  if (!tbody) return;
  const colorMap = { pleno: '#2563EB', senior: '#0891B2', especialista: '#7C3AED', gerente: '#BE185D' };
  tbody.innerHTML = SENIORITY.map(row => {
    const hidden = filterLevel !== 'all' && row.level !== filterLevel;
    return '<tr data-hidden="' + hidden + '">' +
      '<td><span class="level-badge level-' + row.level + '">' + row.label + '</span></td>' +
      '<td>' + row.escopo + '</td>' +
      '<td>' + row.impacto + '</td>' +
      '<td>' + row.autonomia + '</td>' +
      '<td>' + row.complexidade + '</td>' +
      '<td><strong>' + row.papel + '</strong></td>' +
      '</tr>';
  }).join('');
}

function renderLevelDetail(filterLevel) {
  const grid = document.getElementById('levelDetailGrid');
  if (!grid) return;
  const colorClass = { pleno: 'ldc-pleno', senior: 'ldc-senior', especialista: 'ldc-especialista', gerente: 'ldc-gerente' };
  grid.innerHTML = SENIORITY
    .filter(row => filterLevel === 'all' || row.level === filterLevel)
    .map(row => '<div class="level-detail-card ' + colorClass[row.level] + '">' +
      '<div class="ldc-title"><span class="level-badge level-' + row.level + '">' + row.label + '</span></div>' +
      '<div class="ldc-row"><div class="ldc-row-label">Papel</div><div class="ldc-row-value">' + row.papel + '</div></div>' +
      '<div class="ldc-row"><div class="ldc-row-label">Escopo</div><div class="ldc-row-value">' + row.escopo + '</div></div>' +
      '<div class="ldc-row"><div class="ldc-row-label">Impacto</div><div class="ldc-row-value">' + row.impacto + '</div></div>' +
      '<div class="ldc-row"><div class="ldc-row-label">Autonomia</div><div class="ldc-row-value">' + row.autonomia + '</div></div>' +
      '<div class="ldc-row"><div class="ldc-row-label">Complexidade</div><div class="ldc-row-value">' + row.complexidade + '</div></div>' +
      '</div>'
    ).join('');
}

// ============ RENDER COMPETENCIAS ============
function axisClass(axis) {
  const map = {
    'Profundidade Técnica': 'axis-vertical',
    'Ampliação de Escopo': 'axis-diagonal',
    'Mobilidade': 'axis-mobilidade',
    'Expansão de Impacto': 'axis-expansao'
  };
  return map[axis] || 'axis-vertical';
}

function movColor(mov) {
  if (mov.includes('Vertical')) return '#1A56A0';
  if (mov.includes('Diagonal')) return '#1F7A3E';
  if (mov.includes('Lateral')) return '#C05400';
  return '#7C3AED';
}

function renderCompetencias() {
  const container = document.getElementById('competenciasContent');
  if (!container) return;
  container.innerHTML = COMPETENCIAS.map(cat => {
    const items = cat.items.map(item => {
      const hidden = axisFilter !== 'all' && item.axis !== axisFilter;
      return '<div class="comp-card" data-hidden="' + hidden + '" data-axis="' + item.axis + '">' +
        '<div class="comp-card-top">' +
          '<div class="comp-card-name">' + item.name + '</div>' +
          '<span class="comp-card-axis ' + axisClass(item.axis) + '">' + item.axis + '</span>' +
        '</div>' +
        '<div class="comp-card-desc">' + item.desc + '</div>' +
        '<div class="comp-levels">' +
          '<div class="comp-level-row"><span class="comp-level-tag level-pleno">Inicial</span><span class="comp-level-text">' + item.levels.inicial + '</span></div>' +
          '<div class="comp-level-row"><span class="comp-level-tag level-senior">Médio</span><span class="comp-level-text">' + item.levels.medio + '</span></div>' +
          '<div class="comp-level-row"><span class="comp-level-tag level-especialista">Avançado</span><span class="comp-level-text">' + item.levels.final + '</span></div>' +
        '</div>' +
        '<div class="comp-card-footer">' +
          '<span class="comp-movement" style="color:' + movColor(item.movement) + '">&#8594; ' + item.movement + '</span>' +
          '<span class="comp-evidence">Evidência: ' + item.evidence + '</span>' +
        '</div>' +
        '</div>';
    }).join('');
    const catHidden = axisFilter !== 'all' && cat.items.every(i => i.axis !== axisFilter);
    return '<div class="comp-category" ' + (catHidden ? 'style="display:none"' : '') + '>' +
      '<div class="comp-category-header">' +
        '<div class="comp-category-icon" style="background:' + cat.color + '20;color:' + cat.color + '">' + cat.icon + '</div>' +
        '<div class="comp-category-name" style="color:' + cat.color + '">' + cat.category + '</div>' +
      '</div>' +
      '<div class="comp-cards-grid">' + items + '</div>' +
      '</div>';
  }).join('');
}

// ============ RENDER MOVIMENTOS ============
function typeClass(tipo) {
  return 'mov-card-' + tipo.toLowerCase().replace('/', '-');
}
function typeBadge(tipo) {
  return 'badge-' + tipo.toLowerCase().replace('/', '-');
}

function renderMovimentos() {
  const grid = document.getElementById('movimentosGrid');
  if (!grid) return;
  grid.innerHTML = MOVIMENTOS.map(mov => {
    const hiddenLevel = movLevelFilter !== 'all' && mov.cargo !== movLevelFilter;
    const hiddenType = movTypeFilter !== 'all' && mov.tipo !== movTypeFilter;
    const hidden = hiddenLevel || hiddenType;
    return '<div class="mov-card ' + typeClass(mov.tipo) + (mov.highlight ? ' mov-high-impact' : '') + '" data-hidden="' + hidden + '">' +
      '<div class="mov-card-top">' +
        '<div class="mov-card-title">' + mov.movimento + '</div>' +
        '<span class="mov-type-badge ' + typeBadge(mov.tipo) + '">' + mov.tipo + '</span>' +
      '</div>' +
      '<div class="mov-card-meta">' +
        '<span class="mov-level-tag">👤 ' + mov.cargo + '</span>' +
      '</div>' +
      '<div class="mov-card-body"><strong>Desenvolve:</strong> ' + mov.desenvolve + '</div>' +
      '<div class="mov-example">Ex: ' + mov.exemplo + '</div>' +
      '</div>';
  }).join('');
}

// ============ CHART - DASHBOARD RADAR ============
function initRadar() {
  const ctx = document.getElementById('radarChart');
  if (!ctx || radarChart) return;
  radarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Vertical
Profundidade Técnica', 'Diagonal
Ampliação de Escopo', 'Lateral
Mobilidade', 'Radial
Expansão de Impacto'],
      datasets: [{
        label: 'Referência',
        data: [5, 5, 5, 5],
        backgroundColor: 'rgba(59,130,246,0.1)',
        borderColor: 'rgba(59,130,246,0.4)',
        borderDash: [5,5],
        pointRadius: 3
      }]
    },
    options: {
      responsive: true,
      scales: { r: { min: 0, max: 5, ticks: { stepSize: 1, font: { size: 10 } }, pointLabels: { font: { size: 10 }, color: '#1E293B' } } },
      plugins: { legend: { display: false } }
    }
  });
}

// ============ CHART - SELF ASSESSMENT RADAR ============
function initSelfRadar() {
  const ctx = document.getElementById('selfRadarChart');
  if (!ctx || selfRadarChart) return;
  selfRadarChart = new Chart(ctx, {
    type: 'radar',
    data: {
      labels: ['Vertical', 'Diagonal', 'Lateral', 'Radial'],
      datasets: [{
        label: 'Minha avaliação',
        data: [3, 3, 3, 3],
        backgroundColor: 'rgba(59,130,246,0.15)',
        borderColor: '#3B82F6',
        pointBackgroundColor: '#3B82F6',
        pointRadius: 5
      }]
    },
    options: {
      responsive: true,
      scales: { r: { min: 0, max: 5, ticks: { stepSize: 1, font: { size: 10 } }, pointLabels: { font: { size: 11 }, color: '#1E293B' } } },
      plugins: { legend: { display: false } }
    }
  });
}

function updateSelfRadar() {
  if (!selfRadarChart) return;
  const vals = ['vertical','diagonal','lateral','radial'].map(k => parseInt(document.getElementById('slider-' + k).value));
  selfRadarChart.data.datasets[0].data = vals;
  selfRadarChart.update();
}

// ============ SLIDER GRADIENT UPDATE ============
function updateSliderGradient(slider) {
  const val = slider.value;
  const pct = ((val - 1) / 4) * 100;
  const colorMap = {
    'slider-vertical': '#1A56A0',
    'slider-diagonal': '#1F7A3E',
    'slider-lateral': '#C05400',
    'slider-radial': '#6B21A8'
  };
  const color = Object.keys(colorMap).find(k => slider.classList.contains(k));
  const c = colorMap[color] || '#3B82F6';
  slider.style.background = 'linear-gradient(to right, ' + c + ' 0%, ' + c + ' ' + pct + '%, #E2E8F0 ' + pct + '%)';
  const key = slider.id.replace('slider-', '');
  const valEl = document.getElementById('val-' + key);
  if (valEl) valEl.textContent = val;
}

// ============ GOALS ============
function saveGoals() { localStorage.setItem('hrbp_goals', JSON.stringify(goals)); }

function renderGoals() {
  const list = document.getElementById('goalsList');
  const empty = document.getElementById('goalsEmpty');
  if (!list) return;
  if (goals.length === 0) {
    list.innerHTML = '';
    if (empty) empty.removeAttribute('data-hidden');
    return;
  }
  if (empty) empty.setAttribute('data-hidden', 'true');
  const vectorColors = { Vertical: '#1A56A0', Diagonal: '#1F7A3E', Lateral: '#C05400', Radial: '#6B21A8' };
  list.innerHTML = goals.map((g, i) => {
    const color = vectorColors[g.vector] || '#1E293B';
    return '<div class="goal-item">' +
      '<div class="goal-checkbox ' + (g.done ? 'checked' : '') + '" data-idx="' + i + '">' + (g.done ? '✓' : '') + '</div>' +
      '<span class="goal-text ' + (g.done ? 'done' : '') + '">' + g.text + '</span>' +
      '<span class="goal-vector-tag" style="background:' + color + '20;color:' + color + '">' + g.vector + '</span>' +
      '<button class="goal-delete" data-idx="' + i + '">✕</button>' +
      '</div>';
  }).join('');

  list.querySelectorAll('.goal-checkbox').forEach(cb => {
    cb.addEventListener('click', () => {
      const i = parseInt(cb.dataset.idx);
      goals[i].done = !goals[i].done;
      saveGoals(); renderGoals();
    });
  });
  list.querySelectorAll('.goal-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.idx);
      goals.splice(i, 1);
      saveGoals(); renderGoals();
    });
  });
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  // Render all pages
  renderSeniority('all');
  renderLevelDetail('all');
  renderCompetencias();
  renderMovimentos();

  // Init dashboard radar
  initRadar();

  // Navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(item.dataset.page);
    });
  });

  // Dashboard card links
  document.querySelectorAll('[data-page-link]').forEach(card => {
    card.addEventListener('click', () => navigateTo(card.dataset.pageLink));
  });

  // Level selector
  document.getElementById('globalLevelSelector').addEventListener('change', e => setLevel(e.target.value));

  // Sidebar toggle
  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('sidebarToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Seniority filter pills
  document.querySelectorAll('#nivelPills .pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#nivelPills .pill').forEach(p => p.classList.remove('pill-active'));
      pill.classList.add('pill-active');
      renderSeniority(pill.dataset.level);
      renderLevelDetail(pill.dataset.level);
    });
  });

  // Competencias axis filter
  document.querySelectorAll('#axisFilter .pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#axisFilter .pill').forEach(p => p.classList.remove('pill-active'));
      pill.classList.add('pill-active');
      axisFilter = pill.dataset.axis;
      renderCompetencias();
    });
  });

  // Movimentos level filter
  document.querySelectorAll('#movLevelFilter .pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#movLevelFilter .pill').forEach(p => p.classList.remove('pill-active'));
      pill.classList.add('pill-active');
      movLevelFilter = pill.dataset.movLevel;
      renderMovimentos();
    });
  });

  // Movimentos type filter
  document.querySelectorAll('#movTypeFilter .pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#movTypeFilter .pill').forEach(p => {
        p.classList.remove('pill-active');
        ['pill-vertical','pill-horizontal','pill-diagonal','pill-transversal'].forEach(c => {
          if (p.classList.contains(c.replace('pill-','pill-') + '-active')) p.classList.remove(c + '-active');
        });
      });
      pill.classList.add('pill-active');
      movTypeFilter = pill.dataset.movType;
      renderMovimentos();
    });
  });

  // Sliders
  ['vertical','diagonal','lateral','radial'].forEach(key => {
    const slider = document.getElementById('slider-' + key);
    if (!slider) return;
    updateSliderGradient(slider);
    slider.addEventListener('input', () => {
      updateSliderGradient(slider);
      updateSelfRadar();
    });
  });

  // Goals
  renderGoals();
  document.getElementById('addGoalBtn').addEventListener('click', () => {
    const text = document.getElementById('goalText').value.trim();
    const vector = document.getElementById('goalVector').value;
    if (!text) return;
    goals.push({ text, vector, done: false });
    saveGoals();
    renderGoals();
    document.getElementById('goalText').value = '';
  });
  document.getElementById('goalText').addEventListener('keydown', e => {
    if (e.key === 'Enter') document.getElementById('addGoalBtn').click();
  });

  // Notes
  const notes = localStorage.getItem('hrbp_notes') || '';
  document.getElementById('notesArea').value = notes;
  document.getElementById('saveNotes').addEventListener('click', () => {
    localStorage.setItem('hrbp_notes', document.getElementById('notesArea').value);
    const fb = document.getElementById('saveFeedback');
    fb.textContent = '✓ Salvo!';
    setTimeout(() => { fb.textContent = ''; }, 2000);
  });
});

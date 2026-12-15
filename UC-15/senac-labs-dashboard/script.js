document.addEventListener('DOMContentLoaded', carregarDados);

async function carregarDados() {
  try {
    // 1. Ingestão Assíncrona do arquivo CSV local
    const resposta = await fetch('./public/inventario.csv');
    const textoCSV = await resposta.text();

    // 2. Conversão via PapaParse para Objetos JS
    const parsed = Papa.parse(textoCSV, {
      header: true,
      skipEmptyLines: true
    });

    const inventario = parsed.data;

    // 3. Atualização dos Cards Executivos (KPIs)
    atualizarKPIs(inventario);

    // 4. Processamento e Agrupamento dos Dados com .filter e .reduce
    const dadosStatus = processarStatus(inventario);
    const dadosLabs = processarProblemasPorLab(inventario);
    const dadosTempo = processarHistoricoManutencao(inventario);

    // 5. Renderização dos 3 Gráficos no Chart.js
    renderizarGraficoStatus(dadosStatus);
    renderizarGraficoLabs(dadosLabs);
    renderizarGraficoTempo(dadosTempo);

  } catch (erro) {
    console.error("Erro ao carregar os dados:", erro);
  }
}

// --- ATUALIZAÇÃO DOS KPIS ---
function atualizarKPIs(inventario) {
  const total = inventario.length;
  const operacionais = inventario.filter(i => i.Status === 'Operacional').length;
  const manutencao = inventario.filter(i => i.Status === 'Em Manutenção').length;
  const descartados = inventario.filter(i => i.Status === 'Descartado').length;

  document.getElementById('kpiTotal').innerText = total;
  document.getElementById('kpiOperacionais').innerText = operacionais;
  document.getElementById('kpiManutencao').innerText = manutencao;
  document.getElementById('kpiDescartados').innerText = descartados;
}

// --- TRATAMENTO DOS DADOS (O MOTOR) ---

function processarStatus(inventario) {
  const contagem = inventario.reduce((acc, item) => {
    acc[item.Status] = (acc[item.Status] || 0) + 1;
    return acc;
  }, {});

  return { labels: Object.keys(contagem), valores: Object.values(contagem) };
}

function processarProblemasPorLab(inventario) {
  const comDefeito = inventario.filter(
    i => i.Status === "Em Manutenção" || i.Status === "Descartado"
  );

  const agrupado = comDefeito.reduce((acc, item) => {
    acc[item.Laboratorio] = (acc[item.Laboratorio] || 0) + 1;
    return acc;
  }, {});

  return { labels: Object.keys(agrupado), valores: Object.values(agrupado) };
}

function processarHistoricoManutencao(inventario) {
  const porMes = inventario.reduce((acc, item) => {
    const anoMes = item.Ultima_Manutencao.substring(0, 7);
    acc[anoMes] = (acc[anoMes] || 0) + 1;
    return acc;
  }, {});

  // Ordenação cronológica correta utilizando objetos de Data
  const mesesOrdenados = Object.keys(porMes).sort((a, b) => {
    return new Date(a + "-01") - new Date(b + "-01");
  });

  const valores = mesesOrdenados.map(mes => porMes[mes]);

  return { labels: mesesOrdenados, valores };
}

// --- INSTANCIAÇÃO DOS GRÁFICOS (CHART.JS) ---

// Gráfico 1: Rosca (Status com cores de alerta)
function renderizarGraficoStatus(dados) {
  const ctx = document.getElementById('chartStatus').getContext('2d');
  
  const mapaCores = {
    'Operacional': '#198754',   // Verde Bootstrap (success)
    'Em Manutenção': ' #ffc107', // Vermelho Gritante Bootstrap (danger)
    'Descartado': ' #dc3545'     // Cinza Bootstrap (secondary)
  };

  const cores = dados.labels.map(label => mapaCores[label] || '#0d6efd');

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: dados.labels,
      datasets: [{
        data: dados.valores,
        backgroundColor: cores,
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

// Gráfico 2: Barras (Concentração por Lab)
function renderizarGraficoLabs(dados) {
  const ctx = document.getElementById('chartLabs').getContext('2d');

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: dados.labels,
      datasets: [{
        label: 'Qtd. Equipamentos com Defeito/Descarte',
        data: dados.valores,
        backgroundColor: '#dc3545', // vermelho Bootstrap (wadanger)
        borderColor: '#dc3545',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}

// Gráfico 3: Linhas (Evolução Temporal)
function renderizarGraficoTempo(dados) {
  const ctx = document.getElementById('chartTempo').getContext('2d');

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: dados.labels,
      datasets: [{
        label: 'Registros de Manutenção no Tempo',
        data: dados.valores,
        borderColor: '#0d6efd', // Azul Bootstrap (primary)
        backgroundColor: 'rgba(13, 110, 253, 0.15)',
        fill: true,
        tension: 0.3,
        pointRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}
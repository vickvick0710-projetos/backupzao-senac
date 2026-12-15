// Arquivo: frontend/js/painel.js

// ==========================================
// 1. RELÓGIO EM TEMPO REAL
// ==========================================
function atualizarRelogio(){
  const agora = new Date();
  const relogioElemento = document.getElementById('relogioDigital');
  // Formata para 00:00:00
  relogioElemento.innerText = agora.toLocaleTimeString('pt-BR');
}
setInterval(atualizarRelogio, 1000); // Roda a função a cada 1 segundo
atualizarRelogio(); // Chama a primeira vez imediatamente

// ==========================================
// 2. BATER PONTO (POST)
// ==========================================
const btnBaterPonto = document.getElementById('btnBaterPonto');
const toastFeedback = document.getElementById('toastFeedback'); // Aquele alerta verdinho do Figma

btnBaterPonto.addEventListener('click', async () => {
  try {
    const resposta = await fetch('http://localhost:3000/api/ponto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include' // CRÍTICO: Envia o cookie de sessão para provar quem está logado
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      // Mostra o Toast de sucesso
      toastFeedback.innerText = `${dados.mensagem} às ${dados.hora}`;
      toastFeedback.style.backgroundColor = '#10b981'; // Verde Emerald Tailwind
      toastFeedback.style.display = 'block';

      // Esconde o Toast após 4 segundos
      setTimeout(() => toastFeedback.style.display = 'none', 4000);

      // Recarrega a tabela imediatamente para mostrar o novo ponto!
      carregarRelatorio();
    } else {
      // Se der erro (ex: sessão expirou)
      alert(dados.mensagem);
      if (resposta.status === 401) window.location.href = 'index.html';
    }
  } catch (erro) {
    alert("Erro ao registrar o ponto. Verifique sua conexão.");
  }
});

// ==========================================
// 3. CARREGAR RELATÓRIO NA TABELA (GET)
// ==========================================
async function carregarRelatorio(){
  const tbody = document.getElementById('corpoTabelaRelatorio');

  try {
    const resposta = await fetch('http://localhost:3000/api/relatorio', {
      method: 'GET',
      credentials: 'include'
    });

    if (resposta.ok) {
      const registros = await resposta.json();

      // Limpa a tabela antes de injetar os novos dados
      tbody.innerHTML = '';

      // O Motor do Front-end: Cria as linhas dinamicamente
      registros.forEach((ponto) => {
        const linha = document.createElement('tr');

        linha.innerHTML = `
          <td class="p-4 border-b">${ponto.data}</td>
          <td class="p-4 border-b font-bold text-blue-600">${ponto.hora}</td>
          <td class="p-4 border-b">
            <span class="px-2 py-1 bg-green-100 text-green-700 rounded-full text-sm">Registrado</span>
          </td>
        `;

        tbody.appendChild(linha);
      });
    } else {
      if (resposta.status === 401) window.location.href = 'index.html'; // Deslogado
    }
  } catch (erro) {
    console.error("Erro ao buscar relatório:", erro);
  }
}

// Carrega a tabela automaticamente assim que o aluno acessa a página do painel
window.onload = carregarRelatorio;

// ==========================================
// 4. LOGOUT (SAIR DO SISTEMA)
// ==========================================
document.getElementById('btnSair').addEventListener('click', async () => {
  await fetch('http://localhost:3000/api/logout', {
    method: 'POST',
    credentials: 'include'
  });
  window.location.href = 'index.html';
});
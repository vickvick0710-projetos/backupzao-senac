// URL base da API Node.js/Express
const API_URL = 'http://localhost:3000/api/veiculos';

// Mapeamento dos elementos do DOM
const veiculoForm = document.getElementById('veiculoForm');
const placaInput = document.getElementById('placa');
const modeloInput = document.getElementById('modelo');
const capacidadeCargaInput = document.getElementById('capacidadeCarga');
const modoEdicaoInput = document.getElementById('modoEdicao');
const formTitle = document.getElementById('formTitle');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelarEdicao = document.getElementById('btnCancelarEdicao');
const tabelaVeiculos = document.getElementById('tabelaVeiculos');
const alertContainer = document.getElementById('alertContainer');

// Evento disparado quando a página é carregada
document.addEventListener('DOMContentLoaded', carregarVeiculos);

// Evento de submissão do formulário (Cadastro ou Atualização)
veiculoForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const placa = placaInput.value.trim().toUpperCase();
    const modelo = modeloInput.value.trim();
    const capacidadeCarga = parseFloat(capacidadeCargaInput.value);
    const emEdicao = modoEdicaoInput.value === 'true';

    const veiculoData = { placa, modelo, capacidadeCarga };

    if (emEdicao) {
        await atualizarVeiculo(placa, veiculoData);
    } else {
        await cadastrarVeiculo(veiculoData);
    }
});

// ============================================================================
// 1. GET: Listar Frota (Ajustado para ler a propriedade 'veiculos')
// ============================================================================
async function carregarVeiculos() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Servidor retornou status ${response.status}`);
        }

        const dados = await response.json();
        
        // Extrai o array da chave 'veiculos' que vem do seu Back-end: { totalVeiculos: X, veiculos: [...] }
        const listaVeiculos = (dados && Array.isArray(dados.veiculos)) 
            ? dados.veiculos 
            : (Array.isArray(dados) ? dados : []);

        renderizarTabela(listaVeiculos);
    } catch (error) {
        console.error('Erro na requisição GET:', error);
        mostrarAlerta(`Erro de conexão: ${error.message}`, 'danger');
        tabelaVeiculos.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-danger py-4">
                    <i class="bi bi-exclamation-triangle me-1"></i> Não foi possível carregar os dados da frota.
                </td>
            </tr>`;
    }
}

// Renderiza visualmente as linhas na tabela
function renderizarTabela(veiculos) {
    if (!veiculos || veiculos.length === 0) {
        tabelaVeiculos.innerHTML = `
            <tr>
                <td colspan="4" class="text-center text-muted py-4">
                    Nenhum veículo cadastrado na frota Passo Leve.
                </td>
            </tr>`;
        return;
    }

    tabelaVeiculos.innerHTML = veiculos.map(v => `
        <tr>
            <td class="fw-bold text-primary">${v.placa}</td>
            <td>${v.modelo}</td>
            <td>${Number(v.capacidadeCarga).toLocaleString('pt-BR')} kg</td>
            <td class="text-end pe-4">
                <button class="btn btn-sm btn-outline-warning me-1" onclick="prepararEdicao('${v.placa}', '${v.modelo}', ${v.capacidadeCarga})" title="Editar">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deletarVeiculo('${v.placa}')" title="Remover">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// ============================================================================
// 2. POST: Cadastrar Veículo
// ============================================================================
async function cadastrarVeiculo(veiculoData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(veiculoData)
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            mostrarAlerta(`Veículo de placa <strong>${veiculoData.placa}</strong> cadastrado com sucesso!`, 'success');
            limparFormulario();
            carregarVeiculos();
        } else {
            mostrarAlerta(data.mensagem || 'Erro ao cadastrar veículo.', 'warning');
        }
    } catch (error) {
        console.error('Erro no POST:', error);
        mostrarAlerta('Erro ao conectar com o servidor para cadastrar.', 'danger');
    }
}

// ============================================================================
// 3. PUT: Atualizar Veículo por Placa
// ============================================================================
async function atualizarVeiculo(placa, veiculoData) {
    try {
        const response = await fetch(`${API_URL}/${placa}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(veiculoData)
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            mostrarAlerta(`Veículo de placa <strong>${placa}</strong> atualizado com sucesso!`, 'success');
            limparFormulario();
            carregarVeiculos();
        } else {
            mostrarAlerta(data.mensagem || 'Erro ao atualizar veículo.', 'warning');
        }
    } catch (error) {
        console.error('Erro no PUT:', error);
        mostrarAlerta('Erro ao conectar com o servidor para atualizar.', 'danger');
    }
}

// ============================================================================
// 4. DELETE: Remover Veículo
// ============================================================================
async function deletarVeiculo(placa) {
    if (!confirm(`Tem certeza que deseja remover o veículo de placa ${placa} da frota Passo Leve?`)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${placa}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            mostrarAlerta(`Veículo de placa <strong>${placa}</strong> removido com sucesso.`, 'info');
            carregarVeiculos();
        } else {
            const data = await response.json().catch(() => ({}));
            mostrarAlerta(data.mensagem || 'Erro ao remover veículo.', 'warning');
        }
    } catch (error) {
        console.error('Erro no DELETE:', error);
        mostrarAlerta('Erro ao conectar com o servidor para remover.', 'danger');
    }
}

// ============================================================================
// Funções Auxiliares (Formulário e Alertas)
// ============================================================================

// Alterna o formulário para o modo de edição (PUT)
function prepararEdicao(placa, modelo, capacidadeCarga) {
    modoEdicaoInput.value = 'true';
    placaInput.value = placa;
    placaInput.disabled = true; // Bloqueia alteração da placa (ID único)
    modeloInput.value = modelo;
    capacidadeCargaInput.value = capacidadeCarga;

    formTitle.innerHTML = `<i class="bi bi-pencil-square me-1"></i> Editar Veículo (${placa})`;
    btnSalvar.className = 'btn btn-warning';
    btnSalvar.innerHTML = `<i class="bi bi-check-lg me-1"></i> Atualizar Dados`;
    btnCancelarEdicao.classList.remove('d-none');
}

// Restaura o formulário para o modo de cadastro original (POST)
function limparFormulario() {
    veiculoForm.reset();
    modoEdicaoInput.value = 'false';
    placaInput.disabled = false;

    formTitle.innerHTML = `<i class="bi bi-plus-circle me-1"></i> Cadastrar Veículo`;
    btnSalvar.className = 'btn btn-primary';
    btnSalvar.innerHTML = `<i class="bi bi-check-lg me-1"></i> Salvar Veículo`;
    btnCancelarEdicao.classList.add('d-none');
}

// Exibe notificações flutuantes do Bootstrap
function mostrarAlerta(mensagem, tipo) {
    alertContainer.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show shadow-sm" role="alert">
            ${mensagem}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;

    // Apaga a mensagem após 5 segundos
    setTimeout(() => {
        const alert = document.querySelector('.alert');
        if (alert) {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }
    }, 5000);
}
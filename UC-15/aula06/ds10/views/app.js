// URL base da API Node.js/Express para Assets
const API_URL = 'http://localhost:3000/api/assets';

// Mapeamento dos elementos do DOM baseados no HTML de Assets
const assetForm = document.getElementById('assetForm');
const assetIdInput = document.getElementById('assetId');
const nomeInput = document.getElementById('nome');
const tipoImagemVetorInput = document.getElementById('tipo_imagem_vetor');
const urlDaFonteInput = document.getElementById('url_da_fonte');
const formTitle = document.getElementById('formTitle');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelarEdicao = document.getElementById('btnCancelarEdicao');
const tabelaAssets = document.getElementById('tabelaAssets');
const alertContainer = document.getElementById('alertContainer');

// Evento disparado quando a página é carregada
document.addEventListener('DOMContentLoaded', carregarAssets);

// Evento de submissão do formulário (Cadastro ou Atualização)
assetForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = assetIdInput.value;
    const nome = nomeInput.value.trim();
    const tipo_imagem_vetor = tipoImagemVetorInput.value.trim().toUpperCase();
    const url_da_fonte = urlDaFonteInput.value.trim();
    const emEdicao = id !== '';

    if (emEdicao) {
        // Conforme o seu Controller, o PUT atualiza apenas o tipo_imagem_vetor
        const assetData = { tipo_imagem_vetor };
        await atualizarAsset(id, assetData);
    } else {
        const assetData = { nome, tipo_imagem_vetor, url_da_fonte };
        await cadastrarAsset(assetData);
    }
});

// ============================================================================
// 1. GET: Listar Assets
// ============================================================================
async function carregarAssets() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Servidor retornou status ${response.status}`);
        }

        const dados = await response.json();
        
        // Extrai o array da chave 'assets' que vem do seu Back-end: { totalAssets: X, assets: [...] }
        const listaAssets = (dados && Array.isArray(dados.assets)) 
            ? dados.assets 
            : (Array.isArray(dados) ? dados : []);

        renderizarTabela(listaAssets);
    } catch (error) {
        console.error('Erro na requisição GET:', error);
        mostrarAlerta(`Erro de conexão: ${error.message}`, 'danger');
        tabelaAssets.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-danger py-4">
                    <i class="bi bi-exclamation-triangle me-1"></i> Não foi possível carregar os dados da biblioteca.
                </td>
            </tr>`;
    }
}

// Renderiza visualmente as linhas na tabela
function renderizarTabela(assets) {
    if (!assets || assets.length === 0) {
        tabelaAssets.innerHTML = `
            <tr>
                <td colspan="5" class="text-center text-muted py-4">
                    Nenhum asset catalogado na biblioteca.
                </td>
            </tr>`;
        return;
    }

    tabelaAssets.innerHTML = assets.map(a => `
        <tr>
            <td><strong>#${a.id}</strong></td>
            <td>${a.nome}</td>
            <td><span class="badge" style="background-color: #7c3aed;">${a.tipo_imagem_vetor}</span></td>
            <td>
                <a href="${a.url_da_fonte}" target="_blank" class="text-truncate d-inline-block" style="max-width: 200px;" title="${a.url_da_fonte}">
                    ${a.url_da_fonte}
                </a>
            </td>
            <td class="text-end pe-4">
                <button class="btn btn-sm btn-outline-warning me-1" onclick="prepararEdicao(${a.id}, '${a.tipo_imagem_vetor}')" title="Editar Tipo">
                    <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" onclick="deletarAsset(${a.id})" title="Remover">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// ============================================================================
// 2. POST: Catalogar Asset
// ============================================================================
async function cadastrarAsset(assetData) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(assetData)
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            mostrarAlerta(data.Mensagem || `Asset <strong>${assetData.nome}</strong> catalogado com sucesso!`, 'success');
            limparFormulario();
            carregarAssets();
        } else {
            mostrarAlerta(data.erro || 'Erro ao catalogar asset.', 'warning');
        }
    } catch (error) {
        console.error('Erro no POST:', error);
        mostrarAlerta('Erro ao conectar com o servidor para catalogar.', 'danger');
    }
}

// ============================================================================
// 3. PUT: Atualizar Asset por ID
// ============================================================================
async function atualizarAsset(id, assetData) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(assetData)
        });

        const data = await response.json().catch(() => ({}));

        if (response.ok) {
            mostrarAlerta(data.Mensagem || `Asset #${id} atualizado com sucesso!`, 'success');
            limparFormulario();
            carregarAssets();
        } else {
            mostrarAlerta(data.erro || 'Erro ao atualizar asset.', 'warning');
        }
    } catch (error) {
        console.error('Erro no PUT:', error);
        mostrarAlerta('Erro ao conectar com o servidor para atualizar.', 'danger');
    }
}

// ============================================================================
// 4. DELETE: Remover Asset
// ============================================================================
async function deletarAsset(id) {
    if (!confirm(`Tem certeza que deseja remover o asset #${id} da biblioteca?`)) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            mostrarAlerta(`Asset #${id} removido com sucesso.`, 'info');
            carregarAssets();
        } else {
            const data = await response.json().catch(() => ({}));
            mostrarAlerta(data.erro || 'Erro ao remover asset.', 'warning');
        }
    } catch (error) {
        console.error('Erro no DELETE:', error);
        mostrarAlerta('Erro ao conectar com o servidor para remover.', 'danger');
    }
}

// ============================================================================
// Funções Auxiliares (Formulário e Alertas)
// ============================================================================

// Alterna o formulário para o modo de edição (PUT - atualiza apenas o tipo de imagem)
function prepararEdicao(id, tipoAtual) {
    assetIdInput.value = id;
    
    // Como a rota PUT da API atualiza apenas o tipo, bloqueamos os outros campos para clareza
    nomeInput.value = `Asset #${id} (Editando Tipo)`;
    nomeInput.disabled = true;
    urlDaFonteInput.value = 'https://campo-bloqueado-na-edicao.com';
    urlDaFonteInput.disabled = true;

    tipoImagemVetorInput.value = tipoAtual;

    formTitle.innerHTML = `<i class="bi bi-pencil-square me-1"></i> Editar Tipo do Asset #${id}`;
    btnSalvar.className = 'btn text-white';
    btnSalvar.style.backgroundColor = '#7c3aed';
    btnSalvar.innerHTML = `<i class="bi bi-check-lg me-1"></i> Atualizar Alterações`;
    btnCancelarEdicao.classList.remove('d-none');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Restaura o formulário para o modo de cadastro original (POST)
function limparFormulario() {
    assetForm.reset();
    assetIdInput.value = '';
    nomeInput.disabled = false;
    urlDaFonteInput.disabled = false;

    formTitle.innerHTML = `<i class="bi bi-plus-circle me-1"></i> Catalogar Asset`;
    btnSalvar.className = 'btn btn-primary';
    btnSalvar.style.backgroundColor = '';
    btnSalvar.innerHTML = `<i class="bi bi-check-lg me-1"></i> Salvar Asset`;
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
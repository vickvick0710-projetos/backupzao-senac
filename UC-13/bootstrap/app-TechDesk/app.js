// 1. GERENCIAMENTO DE CHAMADO
let chamados = [
    { idChamado: 1, solicitante: "Ana Costa", problema: "Monitor não liga", prioridade: "Média", status: "Pendente", corBadge: "danger" },
    { idChamado: 2, solicitante: "Carlos Lima", problema: "Reset de senha do e-mail", prioridade: "Baixa", status: "Resolvido", corBadge: "success" },
    { idChamado: 3, solicitante: "José Santana", problema: "Wi-fi não conecta", prioridade: "Média", status: "Pendente", corBadge: "danger" },
    { idChamado: 4, solicitante: "Caique Souza", problema: "Não estou conseguindo logar", prioridade: "Alta", status: "Resolvido", corBadge: "success" }
];

//2. Mapeamento do DOM (Selecionando  os  elementos da tela)
const corpoTabela = document.querySelector('#corpo-tabela');
const formChamado = document.querySelector('#modalChamado form');

//3. Funcao para calcular e atualizar os indicadores (Cards no topo)
function atualizarIndicadores(){
    //Conta o  total de itens no array
    const  total = chamados.length;

    //Filtra apenas os chamados pendentes
    const pendentes = chamados.filter(chamado => chamado.status === 'Pendente').length;

    //Filtra os que estao resolvidos e conta
    const resolvidos = chamados.filter(chamado => chamado.status !== 'Resolvido').length;

    //Injeta os valores calculados diretamente no HTML
    document.getElementById('ind-total').innerText = total;
    document.getElementById('ind-pendentes').innerText = pendentes;
    document.getElementById('ind-resolvidos').innerText = resolvidos;
}

//4.Função para desenhar a tabela na tela
function renderizarTabela(){
    //Limpa a tabela antes de desenhar para não duplicar os dados
    corpoTabela.innerHTM = "";

    //Passa por cada chamado no array e cria a linha correspondente
    chamados.forEach(chamado => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td class="fw-bold">${chamado.idChamado}</td>
            <td>${chamado.solicitante}</td>
            <td>${chamado.problema}</td>
            <td>${chamado.prioridade}</td>
            <td><span class="badge bg-${chamado.corBadge} text-dark">${chamado.status}</span></td>
        `;
        corpoTabela.appendChild(linha);
    });

    //Toda vez que a tabela é redesenhada, atualizamos os numeros do painel
    atualizarIndicadores();  
}

//5. Interceptando o envio do formulario do Modal
formChamado.addEventListener('submit', function(event){
    event.preventDefault(); //Impede a pagina de recarregar

    // Capturar os dados digitados pelos usuario
    const novoSolicitante = document.querySelector('#solicitanteChamado').value.toUpperCase();
    const novoProblema = document.querySelector('#problemaChamado').value;
    const novaPrioridade = document.querySelector('#prioridadeChamado').value;

    //Adiciona o novo despacho ao final do array
    chamados.push({
        solicitante: novoSolicitante,
        problema: novoProblema,
        prioridade: novaPrioridade, 
        status: "Aguardando", //Status inicial da operacao
        corBadge: "secondary" // cor cinza boostrap
    });

    // Atualiza a interface (desenha a nova tabela e recalcula os indicadores)
    renderizarTabela();
    //Fecha a janela Modal usando a API JavaScript do Boostrap
    const modalElement = document.getElementById('modalChamado');
    const modalInstance = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
    modalInstance.hide();

    //Mostra o balao de notificacao (Toast) de Sucesso
    const toastElement = document.getElementById('toastSucesso');
    const toast = new bootstrap.Toast(toastElement);   
    toast.show();

    //Limpa os campos do formulario para o proximo cadastro
    this.reset();
})

//Chamada de funcao 
renderizarTabela();
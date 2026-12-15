// 1. Nosso "Banco de Dados" na memória (Array de Objetos)
let frota = [
    { placa: "ABC-1234", motorista: "Marcos Silva", destino: "São Paulo, SP", status: "Em Rota", corBadge: "warning" },
    { placa: "XYZ-9876", motorista: "Ana Costa", destino: "Pátio Matriz", status: "Disponível", corBadge: "success" },
    { placa: "KJD-4521", motorista: "Carlos Souza", destino: "Rio de Janeiro, RJ", status: "Em Rota", corBadge: "warning" },
    { placa: "LPT-8833", motorista: "Beatriz Reis", destino: "Belo Horizonte, MG", status: "Manutenção", corBadge: "danger" },
    { placa: "MNO-7412", motorista: "Ricardo Alves", destino: "Pátio Matriz", status: "Disponível", corBadge: "success" },
    { placa: "QWE-9513", motorista: "Fernanda Lima", destino: "Curitiba, PR", status: "Em Rota", corBadge: "warning" },
    { placa: "RTY-6547", motorista: "Lucas Oliveira", destino: "Porto Alegre, RS", status: "Em Rota", corBadge: "warning" },
    { placa: "UOP-1239", motorista: "Mariana Costa", destino: "Pátio Matriz", status: "Disponível", corBadge: "success" },
    { placa: "ZXC-7894", motorista: "Pedro Santos", destino: "Salvador, BA", status: "Em Rota", corBadge: "warning" },
    { placa: "VBN-3216", motorista: "Juliana Ribeiro", destino: "Manutenção Externa", status: "Manutenção", corBadge: "danger" },
    { placa: "POI-9871", motorista: "Rodrigo Melo", destino: "Recife, PE", status: "Em Rota", corBadge: "warning" },
    { placa: "LKJ-6543", motorista: "Camila Pires", destino: "Pátio Matriz", status: "Disponível", corBadge: "success" },
    { placa: "HGF-4567", motorista: "Bruno Ramos", destino: "Fortaleza, CE", status: "Em Rota", corBadge: "warning" },
    { placa: "DSA-1235", motorista: "Amanda Martins", destino: "Brasília, DF", status: "Em Rota", corBadge: "warning" },
    { placa: "TRE-7890", motorista: "Gabriel Nogueira", destino: "Pátio Matriz", status: "Disponível", corBadge: "success" },
    { placa: "EWQ-3698", motorista: "Larissa Rocha", destino: "Goiânia, GO", status: "Em Rota", corBadge: "warning" },
    { placa: "MNB-2580", motorista: "Thiago Silva", destino: "Manaus, AM", status: "Em Rota", corBadge: "warning" },
    { placa: "CXZ-1470", motorista: "Vanessa Dias", destino: "Pátio Matriz", status: "Disponível", corBadge: "success" },
    { placa: "JHG-3695", motorista: "Felipe Castro", destino: "Campinas, SP", status: "Manutenção", corBadge: "danger" },
    { placa: "KLY-8520", motorista: "Aline Teixeira", destino: "Vitória, ES", status: "Em Rota", corBadge: "warning" }
];

//2. Mapeamento do DOM (Selecionando  os  elementos da tela)
const corpoTabela = document.querySelector('#corpo-tabela');
const formDespacho = document.querySelector('#modalDespacho form');

//3. Funcao para calcular e atualizar os indicadores (Cards no topo)
function atualizarIndicadores(){
    //Conta o  total de itens no array
    const  total = frota.length;

    //Filtra apenas os disponiveis e conta
    const disponiveis = frota.filter(veiculo => veiculo.status === 'Disponível').length;

    //Filtra os qua não estao disponiveis (aguardando ou Em Rota) e conta
    const emOperacao = frota.filter(veiculo => veiculo.status !== 'Disponível').length;

    //Injeta os valores calculados diretamente no HTML
    document.getElementById('ind-total').innerText = total;
    document.getElementById('ind-disponiveis').innerText = disponiveis;
    document.getElementById('ind-operacao').innerText = emOperacao;
}

//4.Função para desenhar a tabela na tela
function renderizarTabela(){
    //Limpa a tabela antes de desenhar para não duplicar os dados
    corpoTabela.innerHTM = "";

    //Passa por cada veiculo no array e cria a linha correspondente
    frota.forEach(veiculo => {
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td class="fw-bold">${veiculo.placa}</td>
            <td>${veiculo.motorista}</td>
            <td>${veiculo.destino}</td>
            <td><span class="badge bg-${veiculo.corBadge} text-dark">${veiculo.status}</span></td>
        `;
        corpoTabela.appendChild(linha);
    });

    //Toda vez que a tabela é redesenhada, atualizamos os numeros do painel
    atualizarIndicadores();  
}

//5. Interceptando o envio do formulario do Modal
formDespacho.addEventListener('submit', function(event){
    event.preventDefault(); //Impede a pagina de recarregar

    // Capturar os dados digitados pelos usuario
    const novaPlaca = document.querySelector('#placaVeiculo').value.toUpperCase();
    const novoDestino = document.querySelector('#destinoVeiculo').value;

    //Adiciona o novo despacho ao final do array
    frota.push({
        placa: novaPlaca,
        motorista: "Não Atribuido", //valor padrao temporario
        destino: novoDestino,
        status: "Aguardando", //Status inicial da operacao
        corBadge: "secondary" // cor cinza boostrap
    });

    // Atualiza a interface (desenha a nova tabela e recalcula os indicadores)
    renderizarTabela();
    //Fecha a janela Modal usando a API JavaScript do Boostrap
    const modalElement = document.getElementById('modalDespacho');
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
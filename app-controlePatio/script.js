// O coração do sistema: O Array vazio

let patio = [];

const formEntrada = document.querySelector("#form-entrada");
const placaInput = document.querySelector("#placa-input");
const listaVeiculos = document.querySelector("#lista-veiculos");
const contadorFrota = document.querySelector("#contador-frota");

// Função para atualizar a tela sempre que o array mudar

function renderizarPatio() {
  // 1. Limpa a tela para não duplicar dados

  listaVeiculos.innerHTML = "";

  // 2. Passa por cada item do array e cria a linha na tela

  patio.forEach((placa) => {
    const li = document.createElement("li");

    li.innerHTML = `

            <span>${placa}</span>

            <button class="btn-saida" onclick="registrarSaida('${placa}')">Dar Saída</button>

        `;

    listaVeiculos.appendChild(li);
  });

  // 3. Atualiza o contador lendo o tamanho do array

  contadorFrota.innerText = patio.length;
}

// Evento: Adicionar placa ao array

formEntrada.addEventListener("submit", (event) => {
  event.preventDefault();

  // Pega o valor, remove espaços em branco e deixa maiúsculo

  const novaPlaca = placaInput.value.trim().toUpperCase();

  // Validação: Checa se a placa já existe no array usando .includes()

  if (patio.includes(novaPlaca)) {
    alert("Atenção: Esta placa já está registrada no pátio!");

    return;
  }

  // Adiciona ao final do array

  patio.push(novaPlaca);

  // Atualiza a interface e limpa o input

  renderizarPatio();

  placaInput.value = "";

  placaInput.focus();
});

// Função para remover placa do array

// A função precisa ser global para o onclick do HTML funcionar

window.registrarSaida = function (placaSaindo) {
  // Usa o .filter() para criar um novo array contendo TUDO, exceto a placa que está saindo

  patio = patio.filter((placaAtual) => placaAtual !== placaSaindo);

  // Atualiza a tela com o novo array

  renderizarPatio();
};

//Função que atualiza o painel
function atualizarPainel() {
  const listaHTML = document.getElementById("listaVeiculos");
  const contadorHTML = document.getElementById("totalContador");

  //Limpa a lista
  listaHTML.innerHTML = "";
}

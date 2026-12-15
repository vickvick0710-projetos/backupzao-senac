//Cenário (Logística): Para organizar a doca de carregamento, o sistema precisa saber em qual posição da fila (índice) está o caminhão com a carga de "Eletrônicos".

//Enunciado: Dado o array abaixo, use o .findIndex() para descobrir a posição do carregamento de eletrônicos.

const doca = [
    {caminhao: 'ABC0-D12', carga: 'Móveis'},
    {caminhao: 'EFG3-H45', carga: 'Alimentos'},
    {caminhao: 'IJL6-M78', carga: 'Eletrônicos'},
    {caminhao: 'NOP9-Q10', carga: 'Granel'},
]

    const lugarNaFila = doca.findIndex(carregamento => carregamento.carga === 'Eletrônicos')

    console.log(lugarNaFila)
//Cenário (Logística): O gestor financeiro precisa consolidar o valor final total gasto com combustível por todos os motoristas em uma viagem de suprimentos.
//Enunciado: Dado o array de notas fiscais de abastecimento, use o método .reduce() para somar e retornar o custo total consolidado.

const notasFiscais= [
    {caminhao: 'ABC0-D12', combustivel: 100},
    {caminhao: 'EFG3-H45', combustivel: 80},
    {caminhao: 'IJL6-M78', combustivel: 150},
    {caminhao: 'NOP9-Q10', combustivel: 60},
]

    const totalNotasFiscais= notasFiscais.reduce((acumulador, caminhao) => {
        return acumulador + caminhao.combustivel
    }, 0)

    console.log(`Total gasto com combustível é: R$ ${totalNotasFiscais}!`)
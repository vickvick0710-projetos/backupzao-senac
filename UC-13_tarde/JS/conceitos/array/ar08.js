// Manipulando Arrays com .reduce()

const bancoDeDadosRH = [
    {nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {nome: 'David', funcao: 'Web Developer', salario: 10500},
    {nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    // .redulce(): Serve para: 
        // -> agregar todos os elementos de um array e reduzir a um unico valor final (soma, media)
        // -> ele usa dois paramentros principais
            // - acumulador: que guarda o resultado provisorio e o item atual

    // AVISO:  O setor financeiro precisa calcular o valor da folha de pagamento de todos os colaboradores

    const totalDaFolha = bancoDeDadosRH.reduce((acumulador, colaborador) => {
        return acumulador + colaborador.salario
    }, 0)

    console.log(`Total a pagar: R$ ${totalDaFolha}!`)
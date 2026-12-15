// Manipulando Arrays com .findIndex()

const bancoDeDadosRH = [
    {nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {nome: 'David', funcao: 'Web Developer', salario: 10500},
    {nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    // .findIndex(): Lozalizador - faz o mesmo que o filter, porem retorna o indece(posicao) daquele item no array

    // SITUAÇÃO: O RH quer saber em que local na fila de demissão está o colaborador Vinny

    const lugarNaFila = bancoDeDadosRH.findIndex(colaboradores => colaboradores.nome === 'Vinny')

    console.log(lugarNaFila)
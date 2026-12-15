// Manipulando Arrays com .map()

const bancoDeDadosRH = [
    {nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {nome: 'David', funcao: 'Web Developer', salario: 10500},
    {nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    //map(): passa por todos os itens do array, aplica uma alteração e gera um novo array do mesmo tamanho com os resultados modificados

    //AVISO: O chefe liberou um aumento de 10% para todos

    const folhaComAumento = bancoDeDadosRH.map(colaboradores => {
        return{
            nome: colaboradores.nome,
            cargo: colaboradores.funcao,
            salarioNovo: colaboradores.salario * 1.10 //aumento de 10%
        }
    })

    console.log(bancoDeDadosRH)
    console.log(folhaComAumento)
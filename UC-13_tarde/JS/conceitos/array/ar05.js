// Manipulando Arrays com .filter()

const bancoDeDadosRH = [
    {nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {nome: 'David', funcao: 'Web Developer', salario: 10500},
    {nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    // .filter(): analisa o array com base em condições (true ou false) e gera um novo array contendo apenas os itens que passaram no teste

    // O RH precisa de uma lista que tenha apenas quem ganha salario acima de 6.500

    const bigSalarios = bancoDeDadosRH.filter(colaboradores => colaboradores.salario > 6500)

    console.log(bigSalarios)
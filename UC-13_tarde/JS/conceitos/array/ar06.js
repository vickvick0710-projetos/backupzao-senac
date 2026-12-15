// Manipulando Arrays com .find()

const bancoDeDadosRH = [
    {nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {nome: 'David', funcao: 'Web Developer', salario: 10500},
    {nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    // find(): Detetive, diferente do filter(), o find() ele varre o array e retorna apenas o primeiro elemento que atende a condição. Se não encontrar nada retorna undefined

    // AVISO: O departamento de RH solicitou a presença do Front-End Developer

    const comparecerAoRh = bancoDeDadosRH.find(colaboradores => colaboradores.funcao === 'Front-End Developer')

    console.log(comparecerAoRh)
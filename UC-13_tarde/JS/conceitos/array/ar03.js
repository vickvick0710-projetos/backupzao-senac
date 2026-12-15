// Manipulando Arrays com .forEach()

const bancoDeDadosRH = [
    {nome: 'Anna', funcao: 'Front-End Developer', salario: 8500},
    {nome: 'Vini', funcao: 'Back-End Developer', salario: 5900},
    {nome: 'Lucca', funcao: 'FullStack Developer', salario: 9500},
    {nome: 'David', funcao: 'Web Developer', salario: 10500},
    {nome: 'Regina', funcao: 'Mobile Developer', salario: 4500}
]

    // .forEach()
        //Entregador - passar de item em item no array e executa uma função para cada um.
        //Não altera o array e não retorna nada, apenas lista ou processa.
    console.log('=== LISTA DE TRANSMISSÃO ===')
    bancoDeDadosRH.forEach(colaboradores => {
        console.log(`Enviar e-mail para: ${colaboradores.nome}-${colaboradores.funcao}`)
    })

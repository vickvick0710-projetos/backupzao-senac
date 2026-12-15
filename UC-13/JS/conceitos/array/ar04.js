// manipulação arrays com .map()

const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 // map(): passa por todos os itens do array, aplica uma alteração e
 //  gera um novo array do mesmo tamanho com os resultados modificados

 // AVISO: o chefe liberou uma aumento de 10% para todos 

 const folhaComAumento = bancoDeDadosRH.map(colaboradores =>{
    return{
        nome: colaboradores.nome,
        cargo: colaboradores.funcao,
        salarioNovo: colaboradores.salario * 1.10 // aumento de 10%
    }

 })
 console.log(folhaComAumento)
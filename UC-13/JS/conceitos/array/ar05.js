
// manipulação arrays com .filter()

const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 // .filter(): analisa o array com base nas condições(true ou false) e gera um novo array contendo apenas os itens que passaram no teste

 // o RH precisa de uma lista que tenha apenas quem ganha um salario acima de 6.500

 const bigSalarios = bancoDeDadosRH.filter(colaboradores =>
 colaboradores.salario > 6500)

 console.log(bigSalarios)
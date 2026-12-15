// manipulação arrays com .every()

const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'Front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 // every(): ele só retorna true se todos os itens atenderam a condição. Ao contrario, vai retornar false .

// o financeiro que saber se todos os colaboradores, ganha acima de 5k

  const maisDe5k = bancoDeDadosRH.every(funcionario => funcionario.salario >= 5000)

 console.log(maisDe5k)
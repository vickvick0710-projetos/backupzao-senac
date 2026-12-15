const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'front End Develorper', id: 850 },

    {nome: 'Vinny', funcao:' Back End Develorper', id: 102 },

    {nome: 'David', funcao:' Web Develorper', id: 1050 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', id: 950 },

    {nome: 'Regina', funcao:' Mobile Develorper', id: 450 },
 ]

 const bigSalarios = bancoDeDadosRH.filter(colaboradores =>
 colaboradores.id === 102)

 console.log(bigSalarios)
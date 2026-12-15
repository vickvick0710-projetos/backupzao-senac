// manipulação arrays com .findIndex()

const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'Front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 //.findIndex(): Localizador - faz o mesmo que o filter, porem retorna o indice(posição)daquele item no array

 //SITUAÇÃO: O RH quer saber em que local na fila de demissão está o colaborador Vinny


 const lugarNaFila = bancoDeDadosRH.findIndex(colaboradores => colaboradores.nome === 'Vinny')

 console.log(lugarNaFila)
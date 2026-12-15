// manipulação arrays com .some()

const listaRH =[

    {nome: 'Ana', funcao:'Front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 // sort():serve para ordenar os elementos de um array. Por padrão, ele ordena em ordem alfabetica. Porém, para ordenar numeros ou objetos, precisamos passar uma função de comparação(a,b). O sort() ele modifica o array original.

  bancoDeDadosRH.sort((a,b) => a.salario - b.salario);// ordem pelo salario.


  listaRH.sort((a, b) => a.nome.localeCompare(b.nome));// ordem pelo nome.

console.log(listaRH);
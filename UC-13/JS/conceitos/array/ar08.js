// manipulação arrays com .reduce()

const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'Front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 //.reduce(): Serve para:
 // -> agregar todos os elementos de um array e reduzir a um unico valor final(some,média)
 //-> ele usa dois parâmetros principais
 // - > acumulador: que guarda o resultado provisorio e o item atual

 const totalDaFolha = bancoDeDadosRH.reduce((acumulador,colaborador) 
 
 =>{
        return acumulador + colaborador.salario

 },0)

 console.log(`Total a pagar:R$ ${totalDaFolha}!`)
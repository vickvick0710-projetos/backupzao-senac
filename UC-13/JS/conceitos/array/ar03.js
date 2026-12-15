// manipulando arrays com .forEach()


 const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

//.forEach()
// entregador- passa de item em item no array e executa uma funcao para cada 
// nao altera o array e nao retorna nada, apenas lista ou processo

console.log('=== LISTA DE TRANSMISSAO ===')
    bancoDeDadosRH.forEach(colaboradores =>{
        console.log(`Enviar e-mail para: ${colaboradores.nome} - ${colaboradores.funcao}`)
    })
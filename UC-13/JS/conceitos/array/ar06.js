// manipulação arrays com .find()

const bancoDeDadosRH =[

    {nome: 'Ana', funcao:'Front End Develorper', salario: 8500 },

    {nome: 'Vinny', funcao:' Back End Develorper', salario: 5900 },

    {nome: 'David', funcao:' Web Develorper', salario: 10500 },

    {nome: 'Lucca', funcao:' Full Stack End Develorper', salario: 9500 },

    {nome: 'Regina', funcao:' Mobile Develorper', salario: 4501 },
 ]

 // find(): Detetive, diferente do filter(),o find() ele varre o array e retorna apenas o primeiro elemento que atende a condição.Se não encontrar nada retorna undefined.

 // AVISO: o departamento de RH solicitou a presença do front_end develover

 const comparecerAoRH = bancoDeDadosRH.find(colaboradores => 
    colaboradores.funcao === 'Front-End Developer')

    console.log(comparecerAoRH)
 
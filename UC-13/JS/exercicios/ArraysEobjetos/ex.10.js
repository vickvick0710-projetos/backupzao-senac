const bancoDeDadosRH =[

    {estudante: 'Ana', statusC: 89},

    {estudante: 'bia', statusC: 67},

    {estudante: 'diego', statusC: 85},

    {estudante: 'vitor', statusC: 85},

 ]

 // every(): ele só retorna true se todos os itens atenderam a condição. Ao contrario, vai retornar false .

// o financeiro que saber se todos os colaboradores, ganha acima de 5k



const status = bancoDeDadosRH.every
(funcionario => funcionario.statusC >= 75)

 console.log(status)
const bancoDeDadosRH =[

    {nome: 'Ana', notaFiscal:'Mercado',  custoTotal: 1000 },

    {nome: 'Bia', notaFiscal:'Farmacia',  custoTotal: 8500 },

    {nome: 'Diego', notaFiscal:'Posto',  custoTotal: 8000},

    {nome: 'Vitor', notaFiscal:'Loja',  custoTotal: 8900 },

   
 ]

 const custoTotalConsolidado = bancoDeDadosRH.reduce((acumulador,colaborador) 
 
 =>{
        return acumulador + colaborador.custoTotal

 },0)

 console.log(`Total do custo acumulado:R$ ${custoTotalConsolidado}!`)
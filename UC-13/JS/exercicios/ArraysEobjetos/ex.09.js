const bancoDeDadosRH =[

    {Caminhão: 'Caminhão pipa', statusC: naoInflamavel },

    {Caminhão: 'Caminhão de carga ps', statusC: naoInflamavel },

    {Caminhão: 'Caminhão etanol', statusC: inflamavel},

   
 ]

 
  const status = bancoDeDadosRH.some(funcionario => funcionario.statusC >= inflamavel)

 console.log(status)
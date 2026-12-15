//Cenário (Logística): Antes de liberar a saída de um pátio unificado, a segurança precisa checar se pelo menos um dos caminhões agendados transporta material inflamável.

//Enunciado: Dado o array de cargas abaixo, use o método .some() para verificar se há algum transporte de risco (inflamavel: true) e exibir um aviso booleano.

const doca = [
    {caminhao: 'ABC0-D12', carga: 'Móveis'},
    {caminhao: 'EFG3-H45', carga: 'Alimentos'},
    {caminhao: 'IJL6-M78', carga: 'Eletrônicos'},
    {caminhao: 'NOP9-Q10', carga: 'Granel'},
    {caminhao: 'WXY4-Z11', carga: 'Gasolina'}
]

    const haInflamavel = doca.some(carga => carga === 'Gasolina');

    console.log(haInflamavel);
//Cenário (Logística): O sistema precisa gerar um relatório ordenando os motoristas do que fez menos entregas para o que fez mais entregas no mês (Ordem Crescente).
//Enunciado: Use o método .sort() combinado com uma função de comparação numérica para ordenar o array abaixo com base na propriedade entregasConcluidas.

const entregasConcluidas= [
    {caminhao: 'ABC0-D12', entregas: 100},
    {caminhao: 'EFG3-H45', entregas: 80},
    {caminhao: 'IJL6-M78', entregas: 150},
    {caminhao: 'NOP9-Q10', entregas: 30},
]

// Acessando a propriedade .entregas de cada objeto
entregasConcluidas.sort((a, b) => a.entregas - b.entregas);

console.log(entregasConcluidas)
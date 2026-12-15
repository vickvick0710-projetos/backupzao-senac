//Cenário (RH): A empresa realizou um treinamento de segurança obrigatório e precisa auditar se todos, sem exceção, os funcionários da equipe concluíram o curso.

//Enunciado: Use o método .every() para validar se a equipe inteira está com o status concluido: true.

const funcionarioRealizouTreinamento = [
    {nome: 'Anna', concluiu: true},
    {nome: 'Vini', concluiu: false},
    {nome: 'Lucca', concluiu: false},
    {nome: 'David', concluiu: true},
    {nome: 'Regina', concluiu: true}
]

const todosConcluiram = funcionarioRealizouTreinamento.every(funcionarioRealizouTreinamento => funcionarioRealizouTreinamento === true);

console.log(todosConcluiram);
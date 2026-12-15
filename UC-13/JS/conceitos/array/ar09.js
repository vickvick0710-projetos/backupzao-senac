// Manipulando arrays com .some()
 
const bancoDeDadosRH = [
    {nome: 'Ana', funcao: 'FrontEnd', salario: 3000},
    {nome: 'bianca', funcao: 'BackEnd', salario: 5000},
    {nome: 'carla', funcao: 'FullStack', salario: 13000},
    {nome: 'xaula', funcao: 'BancoDeDados', salario: 2500},
    {nome: 'Vitor', funcao: 'UX/UI', salario: 2400}
]
 
 
// some(): Passa pelo array e testa se pelo menos um item atende a condicao. Ele nao vai retornar nenhum valor, apenas vai retornar um boleano.
 
// O fincanceiro que saber se pelo menos 1 colaborador, ganha acima de 5k
const maisDe5k = bancoDeDadosRH.some(funcionario => funcionario.salario >= 5000)
 
console.log(maisDe5k)
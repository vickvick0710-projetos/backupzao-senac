// Estrutura Basica de uma função - calcular o salario
 
 
function calcularSalarioLiquido (salarioBruto, descontos){
    let salarioLiquido = salarioBruto - descontos
    return salarioLiquido
}
 
// chamar a função
let salarioArthur = calcularSalarioLiquido(15000, 3500)
console.log('o salário liquido de Arthur é $(salarioArthur)')
 
let salarioDiego = calcularSalarioLiquido(15000, 4500)
console.log('o salário liquido de Diego é $(salarioDiego)')
 
 
//Cenário (RH): Um colaborador mudou de cargo e o sistema precisa atualizar sua ficha.
 
//Enunciado: Crie uma função tradicional chamada promoverColaboradoque receba um objeto de funcionário e um novo cargo. A função deve alterar a propriedade cardo objeto e retornar a ficha atualizada.

//criando objeto
const colaborador = {
    nome: 'Anna', 
    cargo: 'Front-End Developer', 
    salario: 8500
}

//Funcao para alterar o cargo
function promoverColaborador (funcionario, novoCargo) {
    funcionario.cargo = novoCargo
    return funcionario
}

console.log(promoverColaborador(colaborador, `Analista de TI`))
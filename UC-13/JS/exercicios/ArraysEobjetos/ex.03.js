
const colaborador = {
    nome:'Diego',
    cargo:'Estagiario',
    salario: 4000
}

function promoverColaborador (funcionario, novoCargo){
    funcionario.cargo = novoCargo
    return funcionario
}

console.log(promoverColaborador(colaborador,'Analista de T.I'))
//Cenário (RH): O sistema de recrutamento precisa isolar os candidatos que passaram na prova técnica (nota maior ou igual a 7).

//Enunciado: Dado o array de objetos abaixo, use o método .filter() para gerar uma lista contendo apenas os candidatos aprovados.

const recrutamentoCandidatos = [
    {nome: 'Anna', nota: 10},
    {nome: 'Vini', nota: 5},
    {nome: 'Lucca', nota: 6},
    {nome: 'David', nota: 7},
    {nome: 'Regina', nota: 10}
]

    const candidatosAprovados = recrutamentoCandidatos.filter(candidatos => candidatos.nota >= 7)

    console.log(candidatosAprovados)
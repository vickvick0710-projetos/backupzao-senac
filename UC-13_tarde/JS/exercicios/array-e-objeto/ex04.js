//Cenário (Logística): O operador precisa visualizar na tela todas as cidades de destino programadas para o dia.
//Enunciado: Dado o array const destinos = ["São Paulo", "Rio de Janeiro", "Curitiba"];, use o método .forEach() para exibir no console a frase: "Rota do dia: [Nome da Cidade]".

const destinos = ["São Paulo", "Rio de Janeiro", "Curitiba"]

destinos.forEach(cidade => {
        console.log(`Rota do dia: ${cidade}`)
})
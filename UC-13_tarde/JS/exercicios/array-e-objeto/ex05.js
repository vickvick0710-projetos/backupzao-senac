//Cenário (Logística): Devido ao aumento do combustível, todos os fretes da tabela foram reajustados em R$ 50,00.

//Enunciado: Dado o array de valores brutos const valoresAntigos = [150, 320, 410];, use o método .map() para criar um novo array chamado valoresReajustados onde cada frete tenha o acréscimo de 50.

const valoresAntigos = [150, 320, 410]

    const valoresReajustados = valoresAntigos.map(frete => {
        return{
            valorNovo: frete * 0.50 //aumento de 10%
        }
    })

    console.log(`Rota do dia: ${cidade}`)
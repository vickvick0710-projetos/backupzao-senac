/**
 * Calcula o custo do transporte com base na distância e no peso da carga.
 *
 * @param {number} distanciaKm - Distância a ser percorrida em quilómetros.
 * @param {number} pesoKg - Peso da carga em quilogramas.
 * @returns {number} Preço total calculado para o frete.
 */

function calcularPrecoFrete(distanciaKm, pesoKg){
    const LIMITE_DISTANCIA_CURTA = 50
    const TAXA_FIXA_CURTA = 30
    const CUSTO_POR_KM_LONGO = 1.50
    const LIMITE_PESO_EXTRA = 20
    const TAXA_PESO_EXTRA = 10

    // Regra 1: Distancias curtas possuem um taxa fixa estavel
    if (distanciaKm < LIMITE_DISTANCIA_CURTA){
        return TAXA_FIXA_CURTA
    }

    // Regra 2: Distancia longas calculam por km
    let precoTotal = distanciaKm * CUSTO_POR_KM_LONGO

    // Regra 3:  Adiciona sobretaxa se o peso ultrapassar o limite de segunrança
    if(pesoKg > LIMITE_PESO_EXTRA){
        precoTotal += TAXA_PESO_EXTRA
    }

    return precoTotal
}

// Exportacao da funcao para ser utilizada por outros ficheiros do sistema
module.exports = {calcularPrecoFrete}
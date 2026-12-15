/**
 * Calcula o custo do transporte com base na distância e no peso da carga.
 *
 * @param {number} distanciaKm - Distância a ser percorrida em quilómetros.
 * @param {number} pesoKg - Peso da carga em quilogramas.
 * @returns {number} Preço total calculado para o frete.
 */
function calcularPrecoFrete(distanciaKm, pesoKg) {
    // Definição de constantes de negócio (evita "números mágicos" soltos no código)
    const LIMITE_DISTANCIA_CURTA = 50
    const TAXA_FIXA_CURTA = 30
    const CUSTO_POR_KM_LONGO = 1.50
    const LIMITE_PESO_EXTRA = 20
    const TAXA_PRECO_EXTRA = 10

    // Regra 1: Distâncias curtas possuem uma taxa fixa estável
    if (distanciaKm < LIMITE_DISTANCIA_CURTA){
        return TAXA_FIXA_CURTA
    }

    // Regra 2: Distâncias longas calculam custo por km
   let precoTotal = distanciaKm * CUSTO_POR_KM_LONGO


    // Regra 3: Adiciona sobretaxa se o peso ultrapassar o limite de segurança
    if(pesoKg > LIMITE_PESO_EXTRA){
        precoTotal += TAXA_PRECO_EXTRA
    }
    return precoTotal
}

// Exportação da função para ser utilizada por outros ficheiros do sistema

module.exports = { calcularPrecoFrete };
/**
 * Soma o total de um conjunto de valores de faturação de vendas.
 * Responsabilidade: Puramente matemática (somar valores).
 *
 * @param {number[]} faturamentos - Lista de valores de faturação.
 * @returns {number} Soma acumulada dos valores.
 */
function somarFaturamentos() {
    return faturamentos.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0)
}

/**
 * Calcula a média aritmética de faturamento de uma lista de valores.
 * Responsabilidade: Divisão lógica e consistência (evita divisão por zero).
 *
 * @param {number[]} faturamentos - Lista de valores de faturação.
 * @returns {number} Média calculada.
 */
function calcularMedia(faturamentos) {
    if (faturamentos.length === 0){
        return 0;
    }

    const total = somarFaturamentos(faturamentos);
    return total / faturamentos.length;

}

/**
 * Formata os resultados financeiros numa string amigável para leitura.
 * Responsabilidade: Formatação de texto e apresentação visual.
 *
 * @param {number[]} faturamentos - Lista de valores de faturação.
 * @returns {string} Relatório formatado em texto.
 */
function gerarRelatorioTexto() {
    // Formatação de valores para moeda corrente (Euro / Real)

        // Formatador para Moeda (Exemplo: Euro pt-PT)
    const formatador = new Intl.NumberFormat('pt-PT', {
        style: 'currency',
        currency: 'EUR'
    });

    const total = somarFaturamentos(faturamentos);
    const media = calcularMedia(faturamentos);

    return `=== RELATÓRIO DE FATURAÇÃO ===\n` +
           `Total de Vendas: ${formatador.format(total)}\n` +
           `Média por Venda: ${formatador.format(media)}\n` +
           `==============================`;
    

// === ÁREA DE TESTES ===
}
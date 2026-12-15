// Importação do módulo de cálculo de frete
const {calcularPrecoFrete} = require('./calculadoraFrete')

// Configuração do cenário de teste: 120 km com 25 kg
const distanciaTeste = 120
const pesoTeste = 25

// Cálculo esperado: (120 * 1.50) + 10 = R$ 190.00
const precoCalculado = calcularPrecoFrete(distanciaTeste, pesoTeste)

console.log('=== Calculo de frete po distancia ===')
console.log(`Distancia: ${distanciaTeste}`)
console.log(`Peso da carga: ${pesoTeste}`)
console.log(`Preço Final do Transporte: ${precoCalculado.toFixed(2)}`)
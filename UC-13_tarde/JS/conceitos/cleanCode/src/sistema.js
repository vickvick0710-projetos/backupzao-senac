// importacao da funcao validarTransacao
const {validarTransacao} = require('./validadorFinanceiro')

//Dados simulados
const usuarioTest = [
    {nome: 'Ana Maria Braga', saldo: 5000, tipo: 'Comum'},
    {nome: 'Roberto Carlos', saldo: 7000, tipo: 'Admin'},
    {nome: 'Zeca Pagodinho', saldo: 4000, tipo: 'Premium'}
]

console.log('Executando a função para validar transações...')

usuarioTest.forEach(usuario => {
    const compra1 = 3600
    const compra2 = 6000

    // Simulando compra1
    const resultado1 = validarTransacao(usuario, compra1)

    console.log(`Cliente: ${usuario.nome} | Compra: R$ ${compra1} -> ${resultado1.aprovado ? 'SIM': 'NÃO'} | ${resultado1.motivo}`)

    // Simulando compra2
    const resultado2 = validarTransacao(usuario, compra2)

    console.log(`Cliente: ${usuario.nome} | Compra: R$ ${compra2} -> ${resultado2.aprovado ? 'SIM': 'NÃO'} | ${resultado2.motivo}`)
})

console.log('==== Fim da Execução ====')
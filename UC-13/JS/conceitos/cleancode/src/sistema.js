// sistema.js

// Importando a funcionalidade encapsulada de outro arquivo usando require()
const { validarTransacao } = require('./src/validadorFinanceiro');

// Massa de dados de simulação
const usuariosTeste = [
    { nome: "Ana Silva", saldo: 200, tipo: "Comum" },
    { nome: "Bruno Rocha", saldo: 7000, tipo: "Comum" },
    { nome: "Clara Costa", saldo: 15000, tipo: "Premium" }
];

console.log("🚀 Executando o motor de processamento modular de compras...\n");

// Executa testes estruturados
usuariosTeste.forEach(usuario => {
    const compra1 = 150;
    const compra2 = 6000;

    // Simulando compra 1
    const resultado1 = validarTransacao(usuario, compra1);
    console.log(`Cliente: ${usuario.nome} | Compra: R$ ${compra1} -> ${resultado1.aprovado ? "✅" : "❌"} ${resultado1.motivo}`);

    // Simulando compra 2
    const resultado2 = validarTransacao(usuario, compra2);
    console.log(`Cliente: ${usuario.nome} | Compra: R$ ${compra2} -> ${resultado2.aprovado ? "✅" : "❌"} ${resultado2.motivo}`);
    console.log("--------------------------------------------------------------------------------");
});
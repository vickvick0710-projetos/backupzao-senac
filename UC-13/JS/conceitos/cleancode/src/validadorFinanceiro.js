// src/validadorFinanceiro.js

/**
 * Valida se uma transação financeira atende a todos os critérios de negócio da empresa.
 * Aplica o padrão Guard Clauses (Early Return) para eliminar ifs aninhados.
 */
function validarTransacao(usuario, valorCompra) {
    // 1. Desestruturando o objeto para facilitar a leitura das variáveis internas
    const { nome, saldo, tipo } = usuario;

    // 2. Barreira 1: Validação física de valor real
    if (valorCompra <= 0) {
        return { aprovado: false, motivo: "O valor da compra deve ser estritamente maior que zero." };
    }

    // 3. Barreira 2: Verificação de suficiência financeira
    if (saldo < valorCompra) {
        return { aprovado: false, motivo: `Saldo insuficiente. Seu saldo atual é R$ ${saldo}.` };
    }

    // 4. Barreira 3: Limite de segurança de alto valor para perfis padrão
    const limiteAltoValor = 5000;
    const temPerfilAutorizado = tipo === "Premium" || tipo === "Admin";

    if (valorCompra > limiteAltoValor && !temPerfilAutorizado) {
        return { aprovado: false, motivo: "Compras acima de R$ 5000 exigem conta especial (Premium/Admin)." };
    }

    // Happy Path: Se passar de todos os filtros de barreira anteriores, a transação está segura e válida!
    return { aprovado: true, motivo: `Transação de R$ ${valorCompra} realizada com sucesso para ${nome}!` };
}

// Exportando a função para ser utilizada em qualquer outra parte do sistema Node.js
module.exports = { validarTransacao };
function validarTransacao (usuario, valorCompra) {
    // 1- Desestruturando o objeto para facilitar a leitura das variaveis
    const {nome, saldo, tipo} = usuario

    // 2- Validade fisica de valor real
    if(valorCompra <=0){
        return{aprovado: false, motivo: 'O valor da compra deve ser extritamente maior que zero!'}
    }

    // 3- Verificar a situação financeira
    if(saldo < valorCompra){
        return{ aprovado: false, motivo: `Saldo insuficiente! Seu saldo atual é de R$ ${saldo}`}
    }

    // 4- Limite de segurança de alto valor para perfis padrão
    const limiteAltoValor = 5000
    const temPerfilAutorizado = tipo === 'Premium' || tipo === 'Admin' //A variavel pode assumir um valor ou outro

    if(valorCompra > limiteAltoValor && !temPerfilAutorizado){
        return{ aprovado: false, motivo: 'Compras acima de R$5.000, exigem conta especial (Premium/Admin).'}
    }

    //Após passar por todos os filtros
    return{ aprovado: true, motivo: `Transação  de R$ ${valorCompra} realizada com sucesso para ${nome}!`}
}

// Exportar a funcao
module.exports = {validarTransacao}
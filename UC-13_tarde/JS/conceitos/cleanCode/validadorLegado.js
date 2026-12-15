function processarPagamento(usuario, valorDaCompra) {
    if(valorDaCompra > 0){
        if(usuario.saldo >= valorDaCompra){
            if (valorDaCompra > 5000){
                if(usuario.tipo === 'Premium' || usuario.tipo === 'Admin'){
                    console.log(`Sucesso: Compra de R$ ${valorDaCompra} aprovada para o usuario ${usuario.nome}`)
                    return true
                } else{
                    console.log('Compra negada! Comprar acima de 5k exigem conta Premium ou Admin')
                    return false
                }
            } else{
                console.log(`Sucesso: Compra de R$ ${valorDaCompra} aprovada para o usuário ${usuario.nome}`)
                return true
            }
        }else {
            console.log('Saldo insuficiente!')
        }
    } else {
         console.log('NEGADO! Valor da compra deve ser maior que zero!')
    }
}

// Testando código legado
const clienteComum = {nome: 'Gabriel', saldo: 6000, tipo: 'Comum'}
console.log(processarPagamento(clienteComum, 4960))


const clienteVip = {nome: 'Jorge', saldo: 5000, tipo: 'Admin'}
console.log(processarPagamento(clienteVip, 4960))
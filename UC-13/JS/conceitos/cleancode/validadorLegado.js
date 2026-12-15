// Vamos criar um validador de transações financeiras pra um e-commerce.A logica de negocio dita que:

//1. O valor da transação não pode ser menor ou igual a zero.
//2. O comprador precisa ter saldo suficiente para cobrir o valor
//3. Se a transação for acima de R$:5,000,00, ela so´pode ser realizada se o usuario for do tipo " premium" ou " admin"

// validadorLegado.js



function processarPagamento(usuario, valorCompra) {
    if (valorCompra > 0) {
        if (usuario.saldo >= valorCompra) {
            if (valorCompra > 5000) {
                if (usuario.tipo === "Premium" || usuario.tipo === "Admin") {
                    console.log(`✅ Sucesso: Compra de R$ ${valorCompra} aprovada para o usuário ${usuario.nome}!`);
                    return true;
                } else {
                    console.log("❌ Negado: Compras acima de R$ 5000 exigem conta Premium ou Admin.");
                    return false;
                }
            } else {
                console.log(`✅ Sucesso: Compra de R$ ${valorCompra} aprovada para o usuário ${usuario.nome}!`);
                return true;
            }
        } else {
            console.log("❌ Negado: Saldo insuficiente.");
            return false;
        }
    } else {
        console.log("❌ Negado: Valor da compra deve ser maior que zero.");
        return false;
    }
}

// Testando o código legado
const clienteComum = { nome: "Gabriel", saldo: 6000, tipo: "Comum" };
processarPagamento(clienteComum, 5500); // Deve ser negado pelo tipo de conta
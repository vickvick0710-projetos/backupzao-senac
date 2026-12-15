//Controlador = Manipula o produto/objeto é C do MVC
class Estoque {
    constructor (){
        this.produtos = []
    }

    adicionarProduto(produto){
        this.produtos.push(produto)
        console.log(`✅ O produto ${produto.nome} foi cadatrado com sucesso!`)
    }

    filtrarProdutosCaros (valorMinimo){
        const filtrados = this.produtos.filter(produto => produto.preco > valorMinimo)

        console.log(`\n---🔍 Produtos acima de R$ ${valorMinimo.toFixed(2)}---`)
        if(filtrados.length === 0) {
            console.log('Nenhum produto encontrado nessa faixa de preço.')
        } else{
            filtrados.forEach(produto => console.log(produto.exibirResumo()))
        }

        return filtrados
    }
}

module.exports = Estoque
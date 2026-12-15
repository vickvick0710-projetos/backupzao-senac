class Pedido {
    constructor(){
        this.listaDeItens = []
    }

    adicionarItem(item){
        this.listaDeItens.push(item)
    }

    calcularTotal(){
        return this.listaDeItens.reduce((total, item) => {
            return total + (item.preco * item.quantidade)
        }, 0)
    }
}

module.exports = Pedido
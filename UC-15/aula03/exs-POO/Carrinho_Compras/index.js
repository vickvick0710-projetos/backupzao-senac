const Item = require('./Item')
const Pedido = require('./Pedido')

const meuCarrinho = new Pedido()

const item1 = new Item('Caderno', 20, 3)
meuCarrinho.adicionarItem(item1)

const item2 = new Item('Mochila', 155, 2)
meuCarrinho.adicionarItem(item2)

const item3 = new Item('Caneta', 10, 5)
meuCarrinho.adicionarItem(item3)

console.log(`Total do Pedido: R$ ${meuCarrinho.calcularTotal().toFixed(2)}`)
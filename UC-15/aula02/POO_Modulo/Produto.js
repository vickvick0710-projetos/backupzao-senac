//Criação de Classe - é o M = modelo do MVC
class Produto{
    //Construtor
    constructor(id, nome, preco, quantidadeEstoque){
        this.id = id
        this.nome = nome
        this.preco = preco
        this.quantidadeEstoque = quantidadeEstoque
    }

    //Método interno da classe 
    exibirResumo(){
        return `[ID: ${this.id} ${this.nome} - R$ ${this.preco.toFixed(2)} : (${this.quantidadeEstoque})]`
    }
}

module.exports = Produto
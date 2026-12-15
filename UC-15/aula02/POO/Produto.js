//Criação de classe
class Produto{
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

// Controlador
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

// Criar os objetos
const meuEstoque = new Estoque();

const Produto1 = new Produto(1, "Arroz", 5.50, 30);
const Produto2 = new Produto(2, "Feijão", 6.70, 40);
const Produto3 = new Produto(3, "Macarrão", 8.90, 20);
const Produto4 = new Produto(4, "Farinha", 4.20, 50);
const Produto5 = new Produto(5, "Ovos", 20.99, 100);

// Adcionando Produtos e Exibindo Produtos
meuEstoque.adicionarProduto(Produto1);
console.log(Produto1.exibirResumo())

meuEstoque.adicionarProduto(Produto2);
console.log(Produto2.exibirResumo())

meuEstoque.adicionarProduto(Produto3);
console.log(Produto3.exibirResumo())

meuEstoque.adicionarProduto(Produto4);
console.log(Produto4.exibirResumo())

meuEstoque.adicionarProduto(Produto5);
console.log(Produto5.exibirResumo())


// Filtrando Produtos
meuEstoque.filtrarProdutosCaros(7);








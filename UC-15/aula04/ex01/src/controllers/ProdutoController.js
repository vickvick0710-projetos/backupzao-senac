//Importação da classe produto
const Produto = require('../models/Produto')

//Criação da classe controladora do produto
class ProdutoController{
    //Criacao metodo estatico
    static listarProdutos (req, res){
        console.log("-> Listando Produtos...")

        //Simulação de dados
        const p1 = new Produto (1, "Requeijão", 5.70, 10)
        const p2 = new Produto (2, "Queijo", 8.55, 6)
        const p3 = new Produto (3, "Presunto", 3.70, 85)
        const p4 = new Produto (4, "Salame", 4.70, 2)
        const p5 = new Produto (5, "Mortadela", 1.70, 6)

        //array para retornar os produtos
        const listaDeProdutos = [p1, p2, p3, p4, p5]

        // View da nossa API é um JSON
        return res.json({
            mensagem: "Produtos recuperados com sucesso!",
            total: listaDeProdutos.length,
            dados: listaDeProdutos
        })
    }
}

//Expotação do produto
module.exports = ProdutoController
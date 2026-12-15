const Livro = require('../models/Livro')

class LivroController{

    static listarLivros (req, res){
        console.log("-> Listando Meus Livros Favoritos...")

        const l1 = new Livro (1, "Sem Coraçaõ", "Fulana1", 2014)
        const l2 = new Livro (2, "Crônicas Lunares", "Fulana1", 2016)
        const l3 = new Livro (3, "A Rebelde do Deserto", "Fulana1", 2017)

        const listaDeLivros = [l1, l2, l3]

        return res.json({
            mensagem: "Livros recuperados com sucesso!",
            total: listaDeLivros.length,
            dados: listaDeLivros
        })
    }
}

module.exports = LivroController
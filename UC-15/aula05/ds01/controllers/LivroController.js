//Importacao da Class
const Livro = require('../models/Livro')

//classe controladora
class LivroController{

    static listarLivros (req, res){
        //dados
        const l1 = new Livro (1, "Sem Coração", "Fulana1", 2014)
        const l2 = new Livro (2, "Crônicas Lunares", "Fulana2", 2016)
        const l3 = new Livro (3, "A Rebelde do Deserto", "Fulana3", 2017)

        //array de livro
        const catalogo = [l1, l2, l3]

        //
        return res.json({
            Mensagem: "Catálogo da biblioteca recuperados com sucesso!",
            Total: catalogo.length,
            Livros: catalogo
        })
    }
}

module.exports = LivroController
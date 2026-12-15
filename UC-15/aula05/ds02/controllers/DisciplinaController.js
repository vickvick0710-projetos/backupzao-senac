const Disciplina = require('../models/Disciplina')

class DisciplinaController{
    static cadastrarDisciplina(req, res){
        //dados vindos do corpo da requisicao
        const {nome, cargaHoraria} = req.body

        //montando o objeto com os dados recebidos
        const novaDisciplina = new Disciplina(nome, cargaHoraria)

        //retornando resposta 
        return res.status(201).json({
            Mensagem: "Disciplina cadastrada com sucesso!",
            Dados: novaDisciplina
        })
    }
}

module.exports = DisciplinaController
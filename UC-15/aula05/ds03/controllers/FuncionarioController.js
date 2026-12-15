const Funcionario = require('../models/Funcionario')

class FuncionarioController{
    static contratarFuncionario(req, res){
        const{nome, cpf, cargo} = req.body
        const novoFuncionario = new Funcionario(nome, cpf, cargo)

        return req.status(201).json({
            Mensagem: "Funcionario contratado com sucesso!",
            Dados: novoFuncionario
        })
    }
}


module.exports = FuncionarioController;
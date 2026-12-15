class Colaborador{
    constructor(nome, cpf, setor, email, senha, confimarSenha){
        this.nome = nome
        this.cpf = cpf
        this.email = email
        this.setor = setor
        this.senha = senha
        this.confimarSenha = confimarSenha
    }
}

module.exports = Colaborador
class Usuario{
    // criando usuario
    #senha

    constructor(nome, email, senhaInicial){
        this.nome = nome
        this.email = email
        this.senhaInicial = senhaInicial
    }

    alterarSenha(senhaAntiga, novaSenha){
        if(senhaAntiga === this.#senha){
            this.#senha = novaSenha
            return true
        }
        return false
    }

    altenticar(senha){
        return this.#senha === senha
    }
}

module.exports = Usuario
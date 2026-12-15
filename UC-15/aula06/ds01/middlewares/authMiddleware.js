const AppError = require('../utils/AppError')

function verificarAutenticacao(req, res, next){
    // Verificar se existe uma sessão ativa com os dados do user
    if(req.session && req.session.usuario){
        return next() // Segue para o controller
    }

    // Se não estiver logado, bloqueia e retorna o erro 401    
    return next(new AppError("Acesso negado!. Faça login para continuar.", 401))
}

module.exports = verificarAutenticacao
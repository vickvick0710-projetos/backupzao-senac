const AppError = require("../utils/appError")
 
function verificarAutenticacao(req, res, next) {
    if (req.session && (req.session.colaboradorId || req.session.id_colaborador)) {
       return next()
    }
    return next(new AppError('Acesso Negado! Faça login para continuar.', 401) )
}
 
module.exports = verificarAutenticacao
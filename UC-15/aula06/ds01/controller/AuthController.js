const AppError = require('../utils/AppError')

class AuthController {
    // método de login
    static login (req, res, next) {
        try {
            const {email, senha} = req.body

            if(!email || !senha){
                throw new AppError("E-mail e senha são obrigatórios", 400)
            }

            // Apenas para fins didáticos
            if(email === "deyson.jesus@ba.senac.br" && senha === "12345678") {
                // crição da sessão
                req.session.usuario = {
                    email: email,
                    cargo: "Professor de Tecnologia"
                }
                return res.status(200).json({
                    mensagem: "Login realizado com sucesso! Sessão iniciada."
                })
            }
            throw new AppError("Email ou senha inválidos!", 401)

        } catch (error) {
            next(error)
        }
    }

    // método para acessar perfil
    static perfil (req, res, next) {
        try {
            // O middleware de autenticação ja garantiu o acesso.
            return res.status(200).json({
                mensagem: "Acesso autorizado a área restrita.",
                dadosUsuario: req.session.usuario
            })
        } catch (error) {
            next(error)
        }
    }

    // método de logout
    static logout(req, res, next) {
        try {
            // Destruindo a seção
            req.session.destroy((err) =>{
                if (err) {
                    throw new AppError("Erro ao encerrar a sessão!", 500)
                }
                // limpar cookie de sessão no navegador do cliente
                res.clearCookie ('connect.sid')
                return res.status(200).json({
                    mensagem: "Logout realizado com sucesso. Até logo!"
                })
            })
        } catch (error) {
            next(error)
        }
    }
}

module.exports = AuthController
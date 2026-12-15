const bcrypt = require('bcrypt')
const AppError = require("../utils/appError")
const conectarBanco = require("../database/sqlite")
 
class AuthController  {
 
    static async registrar(req, res, next) {
        try {
            const { nome, email, setor, senha } = req.body
           
            //Validação basica
            if(!nome || !email || !setor || !senha) {
                return next(new AppError('Preencha todos os campos', 400))
            }
            // conecção com banco de dados
            const db = await conectarBanco()

            //verificação se o email ja existe
            const emailExiste = await db.get('SELECT id FROM Colaboradores WHERE email = ?', [email])
            if(emailExiste){
                return next(new AppError('Email ja cadastrado', 409))
            }
            // criptografia da senha
            const senhaHash = await bcrypt.hash(senha, 10)
            // inserção dos dados no banco de dados
            await db.run('INSERT INTO Colaboradores (nome, email, setor, senha) VALUES (?, ?, ?, ?)', [nome, email, setor, senhaHash])
 
            // Retorna uma mensagem de sucesso
            return res.status(201).json({ message: 'Colaborador cadastrado com sucesso' })
        }
        catch (error) {
            next(error)
        }
    }
 
    static async login(req, res, next) {
        try {
            const {email, senha} = req.body
            if(!email || !senha) {
                return next(new AppError('Preencha todos os campos', 400))
            }
            // conecção com banco de dados
            const db = await conectarBanco()

            //verificação se o email ja existe
            const colaborador = await db.get('SELECT * FROM Colaboradores WHERE email = ?', [email])
            if(!colaborador){
                return next(new AppError('Email não cadastrado', 401))
            }
            
            // verificação da senha
            const senhaCorreta = await bcrypt.compare(senha, colaborador.senha)
            if(!senhaCorreta){
                return next(new AppError('Senha incorreta', 401))
            }
 
           req.session.colaboradorId = colaborador.id
           req.session.colaboradorNome = colaborador.nome
 
            //retorna os dados do colaborador
            return res.status(200).json({
                message: 'Login realizado com sucesso',
                nome: colaborador.nome
            })
 
        } catch (error) {
            next(error)
        }
    }
 
    static async logout(req, res, next) {
        try {
            req.session.destroy((error) => {
                if (error) {
                    return next(new AppError('Erro ao fazer logout', 500))
                }
                res.clearCookie('connect.sid')
                return res.status(200).json({ message: 'Logout realizado com sucesso' })
            })
        } catch (error) {
            next(error)
        }
    }
}
 
module.exports = AuthController
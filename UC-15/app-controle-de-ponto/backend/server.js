const express = require('express')
const session = require('express-session')
const cors = require('cors')
const routes = require('./routes/routes')
const AppError = require('./utils/appError')
 
const app = express()
const PORT = 3000
 
// Configuração do CORS para permitir requisições de diferentes origens
app.use(cors())
 
// Configuração do express para receber dados em JSON
app.use(express.json())
// Configuração das sessões
app.use(session({
    secret: 'chave-secreta-de-login',  
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60 * 8
    }
}))
 
// integrando as rotas
app.use('/api', routes)
 
// Middleware para tratar erros
app.use((error, req, res, next) => {
    if(error instanceof AppError) {
        return res.status(error.statusCode).json({
            status: 'error',
            message: error.message
        })
    }
 
    console.error("Erro interno fatal: ", error)
 
    return res.status(500).json({
        status: 'error',
        message: 'Erro interno do servidor'
    })
})
 
app.listen(PORT, () => {
    console.log(`API SIGRH rodando em: http://localhost:${PORT}`)
})
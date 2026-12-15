const express = require('express')
const cors = require('cors'); 
const conectarBanco = require('./database/sqlite')
const session = require('express-session')
const AppError = require('./utils/AppError');
const veiculoRoutes = require('./routes/veiculoRoutes');
const authRoutes = require('./routes/authRoutes')
const usuarioRoutes = require('./routes/usuarioRoutes')

const app = express()
const PORT = 3000 || 3001

app.use(express.json())

// configurando o express session
app.use(session({
    secret: "sua-chave-super-secreta-aqui",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // mundando para false pois estamos usado http
        httpOnly: true, // protege contra ataques XSS
        maxAge: 1000 * 60 * 30 // expiração em 30 minutos
    }
}))

// Iniciar o banco
conectarBanco()

app.use(cors());

app.use('/api', veiculoRoutes)
//app.use('/api', authRoutes)
app.use('/api', usuarioRoutes)

// Abaixo das rotas
app.use((erro, req, res, next) =>{
    // 1 -> verifcar se é um erro operacional
    if(erro instanceof AppError) {
        return res.status(erro.statusCode).json({
            status:'erro',
            mensagem: erro.message
        })
    }
    // 2 -> Se não for um AppError, será um erro de programação/servidor
    console.error("💣Erro interno não tratado💥", erro)
    
    // 3 -> Mensagem genérica para o front
    return res.status(500).json({
        status: "erro",
        mensagem: "Falha interna no servidor!"
    })
})

app.listen(PORT, () =>{
    console.log(`🚀 Servidor rodando na porta ${PORT}`)
    console.log(`🌐 Acesse o sistema da Passo Leve: http://localhost:${PORT}/api/veiculos`)
})
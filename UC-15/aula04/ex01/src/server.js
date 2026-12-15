const express = require('express')
const produtoRoutes = require('./routes/ProdutoRoutes')

const app = express()
const PORT = 3000

//Middleware que permite a API receber JSON
app.use(express.json())

//Conectando as rotas
app.use('/api', produtoRoutes)

//inicialização do servidor 
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`)
    console.log(`🌐 Teste no navegador acessando: http://localhost:${PORT}/api/produtos`)
})

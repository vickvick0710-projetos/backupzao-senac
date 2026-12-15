const express = require('express')
const path = require('path')
const assetRoutes = require('./routes/assetRoutes')

const app = express()
const PORT = 3000

app.use(express.json())

// Força o Express a encontrar a pasta 'views' na raiz do projeto
app.use(express.static(path.join(__dirname, 'views')))

// Rotas da API
app.use('/api', assetRoutes)

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
    console.log(`Abra no navegador: http://localhost:${PORT}`)
})
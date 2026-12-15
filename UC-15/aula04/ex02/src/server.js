const express = require('express')
const livroRoutes = require('./routes/LivroRoutes')

const app = express()
const PORT = 3000

app.use(express.json())

app.use('/api', livroRoutes)

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
    console.log(`Teste no navegador acessando: http://localhost:${PORT}/api/livros`)
})
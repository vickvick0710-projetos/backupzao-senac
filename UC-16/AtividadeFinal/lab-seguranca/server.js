const express = require('express');
const routes = require('./routes/routes');

const app = express();
app.use(express.json());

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

app.listen(3000, () => {
  console.log('--- SERVIDOR EM EXECUÇÃO NA PORTA 3000 ---');
});
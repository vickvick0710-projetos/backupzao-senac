// Arquivo: server.js

const express = require('express');
const cors = require('cors');
const equipamentoRoutes = require('./routes/equipamentoRoutes');
const AppError = require('./utils/AppError');
const conectarBanco = require('../src/database/sqlite')

const app = express();
const PORT = 3000 || 3001;

// OBRIGATÓRIO: Sem isso, o req.body no POST e no PUT chegará como 'undefined'
// Este middleware ensina o Express a ler arquivos JSON
app.use(express.json());

conectarBanco()

app.use(cors());

// Conectando as rotas de veículos com o prefixo /api
// Isso significa que todas as rotas de veículos começarão com /api/equiepamentos
app.use('/api', equipamentoRoutes);

//Abaixo das Rotas
app.use((erro, req, res, next)=>{
  //1 -> verificar se é um erro operacional
  if(erro instanceof AppError){
    return res.status(erro.statusCode).json({
      status:'erro',
      mensagem: erro.message
    })
  }

  // 2 -> se não for um Apperro, sera um erro de programacao/servidor
  console.error("💣Erro interno não tratado 💥", erro)

  //Mensagem generica para o front
  return res.status(500).json({
    status:"erro",
    mensagem: "Falha interna no servidor!"
  })
}) 

app.listen(PORT, () => {
  console.log(`🚀 Sistema de Gestão de Kit de EPIs rodando na porta ${PORT}`);
  console.log(`👉 Teste no Postman/Thunder Client usando: http://localhost:${PORT}/api/equipamentos`);
});
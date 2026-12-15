
const express = require('express');
const funcionarioRoutes = require('./routes/funcionarioRoutes');

const app = express();
const PORT = 3000;

// OBRIGATÓRIO: Permite que o Express entenda requisições com corpo em JSON
app.use(express.json());

// Registrando a rota
app.use('/api', funcionarioRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Servidor acadêmico rodando na porta ${PORT}`);
  console.log(`Teste no navegador acessando: http://localhost:${PORT}/api/funcionarios`)
});
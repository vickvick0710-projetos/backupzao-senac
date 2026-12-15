const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/soma', (req, res) => {
  let a = 5;
  let b = 3;
  let soma = a + b;

  res.send(`A soma de ${a} + ${b} = ${soma}!`);
});


app.listen(port, () => {
  console.log(`Servidor rodando no endereço -> http://localhost:${port}`);
});
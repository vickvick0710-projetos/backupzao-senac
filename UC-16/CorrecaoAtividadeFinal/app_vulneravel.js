/**
 * SISTEMA DE GERENCIAMENTO DE USUÁRIOS - VERSÃO VULNERÁVEL
 * Dependências: npm install express better-sqlite3
 */
const express = require('express');
const Database = require('better-sqlite3');

const app = express();
app.use(express.json());

// Banco de dados em memória para testes didáticos
const db = new Database(':memory:');

// Inicialização da tabela com dados pré-carregados
db.exec(`
  CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    senha TEXT,
    email TEXT,
    perfil TEXT
  );
  INSERT INTO usuarios (username, senha, email, perfil) VALUES
    ('admin', 'admin123', 'admin@corporativo.com', 'admin'),
    ('joao_silva', '123456', 'joao@empresa.com', 'comum'),
    ('maria_souza', 'segredo2026', 'maria@empresa.com', 'comum');
`);

// ============================================================================
// FALHA 1: Senha em Texto Claro (Plaintext Storage)
// CWE-312 / OWASP A02:2021 (Cryptographic Failures)
// ============================================================================
app.post('/api/registrar', (req, res) => {
  const { username, senha, email } = req.body;

  // A senha é salva diretamente sem qualquer algoritmo de hashing ou salt
  const query = `INSERT INTO usuarios (username, senha, email, perfil) VALUES ('${username}', '${senha}', '${email}', 'comum')`;

  try {
    db.exec(query);
    return res.status(201).json({ status: 'Usuário cadastrado com sucesso!' });
  } catch (err) {
    // FALHA 4 (parcial): Vazamento de mensagens de erro nativas
    return res.status(500).json({ erroTecnico: err.message });
  }
});

// ============================================================================
// FALHA 2: SQL Injection Clássica (Concatenação de Strings)
// CWE-89 / OWASP A03:2021 (Injection)
// Exploração de teste: username = ' OR '1'='1' --
// ============================================================================
app.post('/api/login', (req, res) => {
  const { username, senha } = req.body;

  // A entrada do usuário é concatenada diretamente na query SQL
  const query = `SELECT id, username, email, perfil FROM usuarios WHERE username = '${username}' AND senha = '${senha}'`;

  try {
    const usuario = db.prepare(query).get();

    if (!usuario) {
      return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    // Retorna dados do usuário autenticado
    return res.json({
      mensagem: 'Login realizado',
      usuario: usuario,
      // Emissão de token inseguro baseado apenas em base64 (sem assinatura criptográfica)
      tokenSessao: Buffer.from(`${usuario.id}:${usuario.username}`).toString('base64')
    });
  } catch (err) {
    // Exposição de stack trace e estrutura do banco para o cliente
    return res.status(500).json({ detalheErroBanco: err.message, queryExecutada: query });
  }
});

// ============================================================================
// FALHA 3: Quebra de Controle de Acesso / IDOR (Insecure Direct Object Reference)
// CWE-639 / OWASP A01:2021 (Broken Access Control)
// Exploração de teste: Qualquer um altera o ID na URL e vê dados de terceiros
// ============================================================================
app.get('/api/perfil/:id', (req, res) => {
  const usuarioId = req.params.id;

  // O endpoint não valida quem é o usuário logado e entrega o registro solicitado
  const usuario = db.prepare(`SELECT id, username, email, perfil, senha FROM usuarios WHERE id = ?`).get(usuarioId);

  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não localizado' });
  }

  // Vazamento do campo 'senha' no payload de resposta
  return res.json(usuario);
});

app.listen(3000, () => {
  console.log('--- SERVIDOR EM EXECUÇÃO NA PORTA 3000 ---');
});
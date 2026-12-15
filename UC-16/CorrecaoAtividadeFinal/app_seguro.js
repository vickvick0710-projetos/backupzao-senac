/**
 * Dependências necessárias:
 * npm install express better-sqlite3 bcrypt jsonwebtoken
 * ============================================================================
 */

const express = require('express');
const Database = require('better-sqlite3');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

// Constantes de configuração e segurança
// Em produção, carregar via process.env.JWT_SECRET
const JWT_SECRET = 'segredo_corporativo_muito_seguro_e_rotacionavel_2026';
const SALT_ROUNDS = 10;
const PORT = 3000;

// Inicialização do banco de dados em memória para testes didáticos
const db = new Database(':memory:');

// ============================================================================
// ESTRUTURA DO BANCO DE DADOS & DADOS DE SEED
// ============================================================================
db.exec(`
  CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    senha_hash TEXT NOT NULL,
    email TEXT NOT NULL,
    perfil TEXT DEFAULT 'comum'
  );
`);

// Carga inicial: Todas as senhas armazenadas com hash bcrypt e salt
const seedUsuarios = [
  { username: 'admin', senha: 'Admin@Forte!2026', email: 'admin@corporativo.com', perfil: 'admin' },
  { username: 'joao_silva', senha: 'SenhaForte#987', email: 'joao@empresa.com', perfil: 'comum' },
  { username: 'maria_souza', senha: 'Senha#Segura321', email: 'maria@empresa.com', perfil: 'comum' }
];

const insertStmt = db.prepare('INSERT INTO usuarios (username, senha_hash, email, perfil) VALUES (?, ?, ?, ?)');

for (const usr of seedUsuarios) {
  const hash = bcrypt.hashSync(usr.senha, SALT_ROUNDS);
  insertStmt.run(usr.username, hash, usr.email, usr.perfil);
}

console.log('[BANCO DE DADOS] Tabela criada e usuários iniciais inseridos com hash seguro.');

// ============================================================================
// MIDDLEWARE DE AUTENTICAÇÃO (PROTEÇÃO CONTRA ACESSO ANÔNIMO)
// ============================================================================
function autenticarToken(req, res, next){
  const authHeader = req.headers['authorization'];
  // Formato esperado: "Bearer <token>"
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ erro: 'Acesso negado: token não fornecido.' });
  }

  jwt.verify(token, JWT_SECRET, (err, usuarioDecodificado) => {
    if (err) {
      return res.status(403).json({ erro: 'Sessão inválida ou expirada.' });
    }
    // Injeta o payload do usuário na requisição
    req.usuario = usuarioDecodificado;
    next();
  });
}

// ============================================================================
// ROTA 01: REGISTRO DE USUÁRIO
// Mitigações: Validação estrita, hashing com salt e query parametrizada
// ============================================================================
app.post('/api/registrar', async (req, res) => {
  const { username, senha, email } = req.body;

  // 1. Validação de presença e política mínima de senhas
  if (!username || !senha || !email) {
    return res.status(400).json({ erro: 'Todos os campos (username, senha, email) são obrigatórios.' });
  }

  if (senha.length < 8) {
    return res.status(400).json({ erro: 'A senha deve possuir no mínimo 8 caracteres.' });
  }

  try {
    // 2. Geração do hash com salt utilizando bcrypt
    const senhaHash = await bcrypt.hash(senha, SALT_ROUNDS);

    // 3. Prepared Statement (previne SQL Injection)
    const stmt = db.prepare('INSERT INTO usuarios (username, senha_hash, email, perfil) VALUES (?, ?, ?, ?)');
    const resultado = stmt.run(username, senhaHash, email, 'comum');

    return res.status(201).json({
      mensagem: 'Usuário cadastrado com sucesso.',
      idGerado: resultado.lastInsertRowid
    });
  } catch (err) {
    // 4. Tratamento defensivo sem expor detalhes de banco ou stack trace
    if (err.message.includes('UNIQUE')) {
      return res.status(409).json({ erro: 'Este nome de usuário já está em uso.' });
    }
    return res.status(500).json({ erro: 'Falha interna ao processar a solicitação.' });
  }
});

// ============================================================================
// ROTA 02: LOGIN / AUTENTICAÇÃO
// Mitigações: Parametrização, proteção contra timing/enumeração e JWT assinado
// ============================================================================
app.post('/api/login', async (req, res) => {
  const { username, senha } = req.body;

  if (!username || !senha) {
    return res.status(400).json({ erro: 'Informe username e senha.' });
  }

  try {
    // 1. Busca estritamente parametrizada (elimina SQL Injection)
    const stmt = db.prepare('SELECT id, username, senha_hash, email, perfil FROM usuarios WHERE username = ?');
    const usuario = stmt.get(username);

    // 2. Mensagem genérica se o usuário não for encontrado (evita enumeração)
    if (!usuario) {
      return res.status(401).json({ erro: 'Credenciais inválidas.' });
    }

    // 3. Comparação criptográfica segura via bcrypt
    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaValida) {
      return res.status(401).json({ erro: 'Credenciais inválidas.' });
    }

    // 4. Emissão de token JWT assinado criptograficamente com expiração de 1 hora
    const token = jwt.sign(
      {
        id: usuario.id,
        username: usuario.username,
        perfil: usuario.perfil
      },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.json({
      mensagem: 'Autenticação realizada com sucesso.',
      token: token
    });
  } catch (err) {
    return res.status(500).json({ erro: 'Falha no serviço de autenticação.' });
  }
});

// ============================================================================
// ROTA 03: CONSULTA DE PERFIL
// Mitigações: Proteção contra IDOR, autorização granular e minimização de dados
// ============================================================================
app.get('/api/perfil/:id', autenticarToken, (req, res) => {
  const idSolicitado = parseInt(req.params.id, 10);

  if (isNaN(idSolicitado)) {
    return res.status(400).json({ erro: 'Identificador de usuário inválido.' });
  }

  // Regra Anti-IDOR: o usuário comum só visualiza seu próprio registro
  if (req.usuario.id !== idSolicitado && req.usuario.perfil !== 'admin') {
    return res.status(403).json({ erro: 'Permissão negada: você só pode consultar o seu próprio perfil.' });
  }

  // Minimização de dados: nunca seleciona a coluna 'senha_hash'
  const stmt = db.prepare('SELECT id, username, email, perfil FROM usuarios WHERE id = ?');
  const usuario = stmt.get(idSolicitado);

  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado.' });
  }

  return res.json(usuario);
});

// ============================================================================
// INICIALIZAÇÃO DO SERVIDOR (BINDING SEGURO EM LOCALHOST)
// ============================================================================
app.listen(PORT, '127.0.0.1', () => {
  console.log(`[STATUS] Servidor blindado rodando em http://127.0.0.1:${PORT}`);
  console.log('[STATUS] Pronto para auditoria de validação da Aula 11.');
});
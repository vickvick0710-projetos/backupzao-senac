const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../database/sqlite');

const SEGREDO_JWT = process.env.JWT_SECRET || 'chave_secreta_padrao_desenvolvimento';

class AuthController {
  // ==========================================================================
  // FASE 2: Cadastro de Usuário (/api/registrar)
  // ==========================================================================
  static async registrar(req, res, next) {
    try {
      const { username, senha, email } = req.body;

      // 1. Validação de Entrada: verifica se há campos nulos ou senha inferior a 8 dígitos
      if (!username || !senha || !email || senha.length < 8) {
        return res.status(400).json({
          erro: 'Dados inválidos. Todos os campos são obrigatórios e a senha deve ter no mínimo 8 caracteres.',
        });
      }

      const emailExiste = await db.get('SELECT id FROM Usuario WHERE email = ?', [email])
      
      if(emailExiste){
        return next(new AppError('Email ja cadastrado', 409))
      }

      // 2. Aplicação de Hash com Salt usando bcrypt
      const hash = await bcrypt.hash(senha, 10);

      // 3. Prepared Statement (Ordem estrita: username, senha_hash, email, perfil)
      const stmt = db.prepare(
        'INSERT INTO usuarios (username, senha_hash, email, perfil) VALUES (?, ?, ?, ?)'
      );
      stmt.run(username, hash, email, 'comum');

      return res.status(201).json({ status: 'Usuário cadastrado com sucesso!' });

    } catch (error) {
        next(error)
    }
  }

  // ==========================================================================
  // FASE 3: Autenticação e Emissão de Token (/api/login)
  // ==========================================================================
  static async login(req, res, next) {
    try {
      const { username, senha } = req.body;

      // Validação de presença de credenciais
      if (!username || !senha) {
        return res.status(400).json({ erro: 'Usuário e senha são obrigatórios.' });
      }

      // 1. Parametrização Estrita: Busca o registro unicamente pelo username
      const stmt = db.prepare(
        'SELECT id, username, senha_hash, email, perfil FROM usuarios WHERE username = ?'
      );
      const usuario = stmt.get(username)('SELECT * FROM usuarios WHERE email = ?', [email])
      if(!usuario){
        return next(new AppError('Usuário não cadastrado', 401))
      }
            

      // 2. Comparação Segura: Valida a senha contra o hash usando bcrypt
      const valida = await bcrypt.compare(senha, usuario.senha_hash);

      if(!valida){
        return next(new AppError('Senha incorreta', 401))
      }


      // 3. Emissão de Sessão Criptográfica (JWT)
      const token = jwt.sign(
        {
          id: usuario.id,
          username: usuario.username,
          perfil: usuario.perfil,
        },
        SEGREDO_JWT,
        { expiresIn: '1h' } // Validade de 1 hora
      );

      return res.status(200).json({
        mensagem: 'Login realizado com sucesso',
        token: token,
      });

    } catch (err) {
      next(error)
    }
  }

  // ==========================================================================
  // FASE 4: Consulta de Perfil Protegida e Anti-IDOR (/api/perfil/:id)
  // ==========================================================================
  static perfil(req, res) {
    try {
      const paramId = parseInt(req.params.id, 10);

      // Validação básica do parâmetro da rota
      if (isNaN(paramId)) {
        return res.status(400).json({ erro: 'ID de usuário inválido.' });
      }

      // Regra Anti-IDOR: O usuário só acessa seu próprio ID a menos que seja 'admin'
      if (req.usuario.id !== paramId && req.usuario.perfil !== 'admin') {
        return res.status(403).json({ erro: 'Permissão insuficiente.' });
      }

      // Minimização de Dados: OMITA a coluna de senha no SELECT
      const stmt = db.prepare(
        'SELECT id, username, email, perfil FROM usuarios WHERE id = ?'
      );
      const usuario = stmt.get(paramId);

      if (!usuario) {
        return res.status(404).json({ erro: 'Usuário não localizado.' });
      }

      return res.json(usuario);

    } catch (err) {
      return res.status(500).json({ erro: 'Erro interno no servidor.' });
    }
  }
}

module.exports = AuthController;
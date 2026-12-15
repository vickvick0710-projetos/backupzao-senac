// Arquivo: src/controllers/UsuarioController.js

const bcrypt = require('bcrypt');
const AppError = require('../utils/AppError');
const conectarBanco = require('../database/sqlite');

class UsuarioController{

  // ==========================================
  // POST /api/registrar (Cadastro Blindado)
  // ==========================================
  static async registrar(req, res, next) {
    try {
      const { nome, email, senha } = req.body;

      if (!nome || !email || !senha) {
        throw new AppError("Nome, e-mail e senha são obrigatórios.", 400);
      }

      const db = await conectarBanco();

      // 1. Verifica se o e-mail já existe no banco
      const usuarioExistente = await db.get(`SELECT id FROM Usuarios WHERE email = ?`, [email]);
      if (usuarioExistente) {
        throw new AppError("Este e-mail já está em uso.", 409);
      }

      // 2. O Pulo do Gato: Gerando o Hash da Senha
      // O número 10 é o "Salt Rounds" (Custo de processamento). Quanto maior, mais seguro e mais lento.
      const senhaCriptografada = await bcrypt.hash(senha, 10);

      // 3. Salvando no banco com a senha embaralhada
      const resultado = await db.run(
        `INSERT INTO Usuarios (nome, email, senha) VALUES (?, ?, ?)`,
        [nome, email, senhaCriptografada]
      );

      return res.status(201).json({
        mensagem: "Usuário cadastrado com sucesso!",
        dados: { id: resultado.lastID, nome, email } // Nunca devolva a senha na resposta!
      });

    } catch (erro) {
      next(erro);
    }
  }

  // ==========================================
  // POST /api/login (A Prova de Identidade)
  // ==========================================
  static async login(req, res, next) {
    try {
      const { email, senha } = req.body;

      if (!email || !senha) {
        throw new AppError("E-mail e senha são obrigatórios.", 400);
      }

      const db = await conectarBanco();

      // 1. Busca o usuário no banco pelo e-mail
      const usuario = await db.get(`SELECT * FROM Usuarios WHERE email = ?`, [email]);

      // Regra de Ouro: Se não achar o usuário, a mensagem é genérica!
      if (!usuario) {
        throw new AppError("E-mail ou senha inválidos.", 401);
      }

      // 2. Compara a senha em texto claro (do req.body) com o Hash salvo no banco
      const senhaValida = await bcrypt.compare(senha, usuario.senha);

      if (!senhaValida) {
        throw new AppError("E-mail ou senha inválidos.", 401);
      }

      // 3. Se passou pelas validações, cria a sessão (Herdado da Aula 14)
      req.session.usuario = {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
      };

      return res.status(200).json({
        mensagem: `Bem-vindo(a), ${usuario.nome}! Login realizado com sucesso.`
      });

    } catch (erro) {
      next(erro);
    }
  }

  // ==========================================
  // POST /api/logout (Encerramento)
  // ==========================================
  static async logout(req, res, next) {
    try {
      if (!req.session.usuario) {
        throw new AppError("Você não está logado no sistema.", 400);
      }

      // Destrói a sessão no backend e limpa o cookie no frontend
      req.session.destroy((err) => {
        if (err) throw new AppError("Erro ao encerrar sessão.", 500);

        res.clearCookie('connect.sid');
        return res.status(200).json({ mensagem: "Logout efetuado com sucesso." });
      });

    } catch (erro) {
      next(erro);
    }
  }
}

module.exports = UsuarioController;
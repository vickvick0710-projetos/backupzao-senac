const jwt = require('jsonwebtoken');

// Chave secreta para assinar e verificar o JWT (em produção, deve vir de process.env)
const SEGREDO_JWT = process.env.JWT_SECRET || 'chave_secreta_padrao_desenvolvimento';

function autenticarToken(req, res, next) {
  // Acessa o cabeçalho Authorization enviado pelo cliente
  const authHeader = req.headers['authorization'];
  
  // O formato esperado é "Bearer <token>". O split sepra o prefixo do hash do token
  const token = authHeader && authHeader.split(' ')[1];

  // Caso o token não seja fornecido, bloqueia com 401 (Não Autorizado)
  if (!token) {
    return res.status(401).json({ erro: 'Acesso negado. Token não fornecido.' });
  }

  // Verifica a validade e a integridade do token
  jwt.verify(token, SEGREDO_JWT, (err, usuarioDecodificado) => {
    // Se o token for alterado ou tiver expirado, retorna 403 (Proibido)
    if (err) {
      return res.status(403).json({ erro: 'Token inválido ou expirado.' });
    }

    // Armazena a carga útil decodificada (ex: id, username, perfil) no objeto req
    req.usuario = usuarioDecodificado;

    // Autoriza a requisição a prosseguir para a controller da rota
    next();
  });
}

module.exports = autenticarToken;
// Arquivo: src/routes/usuarioRoutes.js

const express = require('express');
const router = express.Router();
const UsuarioController = require('../controller/UsuarioController');

// Rotas de Autenticação e Cadastro
router.post('/registrar', UsuarioController.registrar);
router.post('/login', UsuarioController.login);
router.post('/logout', UsuarioController.logout);

module.exports = router;
const express = require('express')
const router = express.Router()
const AuthController = require('../controller/AuthController')
const verificarAutenticacao = require('../middlewares/authMiddleware')

// rotas publicas
router.post('/login', AuthController.login)
router.post('/logout', AuthController.logout)

// rota protegida
router.get('/perfil', verificarAutenticacao, AuthController.perfil)

module.exports = router
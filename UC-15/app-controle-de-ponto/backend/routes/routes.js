const express = require('express')
const router = express.Router()
 
const AuthController = require("../controllers/AuthController")
const PontoController = require("../controllers/PontoController")
const verificarAutenticacao = require("../middlewares/authMiddlewares")
 
// rotas públicas
router.post('/registrar', AuthController.registrar)
router.post('/login', AuthController.login)
router.post('/logout', AuthController.logout)
 
// rotas protegidas
router.post('/ponto', verificarAutenticacao, PontoController.baterPonto)
router.get('/relatorio', verificarAutenticacao, PontoController.emitirRelatorio)
 
module.exports = router
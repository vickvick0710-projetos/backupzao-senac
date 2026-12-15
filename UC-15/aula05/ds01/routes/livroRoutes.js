// Importacao do controlador e das dependencias
const LivroController = require('../controllers/LivroController')
const express = require('express')
const router = express.Router()

// definindo rotas
router.get('/Livros', LivroController.listarLivros)

// exportacao da rota
module.exports = router
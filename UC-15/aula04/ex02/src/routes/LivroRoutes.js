const express = require('express')
const router = express.Router()
const LivroController = require('../controllers/LivroController')

router.get('/livros', LivroController.listarLivros)

module.exports = router
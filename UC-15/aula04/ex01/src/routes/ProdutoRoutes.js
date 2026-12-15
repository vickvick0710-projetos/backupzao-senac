const express = require('express')
const router = express.Router()
const ProdutoController = require('../controllers/ProdutoController')

//Rota pra acessar a lista de Prdutos
router.get('/produtos', ProdutoController.listarProdutos)
// Exportação da rota
module.exports = router
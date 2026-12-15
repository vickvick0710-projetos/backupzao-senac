const express = require('express')
const router = express.Router()
const FuncionarioController = require('../controllers/FuncionarioController')

router.post('/funcionarios', FuncionarioController.contratarFuncionario)

module.exports = router
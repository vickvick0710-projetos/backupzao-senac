const DisciplinaController = require('../controllers/DisciplinaController')
const express = require('express')
const router = express.Router()

router.post('/disciplinas', DisciplinaController.cadastrarDisciplina)

module.exports = router
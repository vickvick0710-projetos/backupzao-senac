const express = require('express')
const router = express.Router()
const AssetController = require('../controllers/AssetController')

router.post('/assets', AssetController.catalogar)
router.get('/assets', AssetController.listar)
router.put('/assets/:id', AssetController.atualizar)
router.delete('/assets/:id', AssetController.remover)

module.exports = router
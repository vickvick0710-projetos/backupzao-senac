const express = require('express');
const router = express.Router();
const EquipamentoController = require('../controllers/EquipamentoController');

// Rotas Gerais 
router.post('equipamentos', EquipamentoController.cadastrar);
router.get('equipamentos', EquipamentoController.listar);

// Rotas Específicas 
router.put('equipamentos/:patrimonio', EquipamentoController.atualizar);
router.delete('equipamentos/:patrimonio', EquipamentoController.remover);

module.exports = router;



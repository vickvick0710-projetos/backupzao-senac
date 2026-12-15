const { Router } = require('express');
const AuthController = require('../controllers/AuthController');
const autenticarToken = require('../middlewares/authMiddleware');

const router = Router();

// Rotas públicas (não necessitam de autenticação prévia)
router.post('/registrar', AuthController.registrar);
router.post('/login', AuthController.login);

// Rota privada (passa pelo middleware autenticarToken antes do controller)
router.get('/perfil/:id', autenticarToken, AuthController.perfil);

module.exports = router;
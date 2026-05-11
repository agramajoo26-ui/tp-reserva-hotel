const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const verificarToken = require('../middleware/auth');

router.post('/register', authController.registrar);
router.post('/login', authController.login);
// Nueva ruta protegida para el panel admin
router.get('/usuarios', verificarToken, authController.obtenerUsuarios);

module.exports = router;
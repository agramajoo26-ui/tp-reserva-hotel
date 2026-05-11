const express = require('express');
const router = express.Router();
const controladores = require('../controllers/controllers');
const verificarToken = require('../middleware/auth');

// Ruta para que el cliente haga una reserva
router.post('/', verificarToken, controladores.crearReserva);

// Ruta para que el ADMIN vea todas las reservas
router.get('/', verificarToken, controladores.obtenerTodasLasReservas); 

module.exports = router;
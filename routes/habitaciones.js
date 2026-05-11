const express = require('express');
const router = express.Router();
const habitacionesControlador = require('../controllers/controllers');
const verificarToken = require('../middleware/auth'); // Importamos la seguridad

router.get('/', habitacionesControlador.obtenerHabitaciones);
router.post('/', verificarToken, habitacionesControlador.crearHabitacion); // La nueva ruta

module.exports = router;
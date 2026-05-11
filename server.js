const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

// Importamos tu conexión de la base de datos
require('./db/index');

// Rutas de Autenticación (Login / Registro)
const authRutas = require('./routes/auth');
app.use('/api/auth', authRutas);

// Rutas de Habitaciones
const habitacionesRutas = require('./routes/habitaciones');
app.use('/api/habitaciones', habitacionesRutas);

// Rutas de Reservas
const reservasRutas = require('./routes/reservas');
app.use('/api/reservas', reservasRutas);

app.get('/', (req, res) => {
    res.send('¡Servidor del Hotel funcionando a la perfección!');
});

const PUERTO = process.env.PUERTO || 3000;
app.listen(PUERTO, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PUERTO}`);
});
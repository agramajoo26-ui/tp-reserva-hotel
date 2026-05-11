const mysql = require('mysql2');
require('dotenv').config();

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USUARIO,
    password: process.env.DB_CLAVE,
    database: process.env.DB_NOMBRE
});

conexion.connect((error) => {
    if (error) {
        console.error('❌ Error al conectar a la base de datos:', error.message);
        return;
    }
    console.log('✅ Conectado exitosamente a la base de datos MySQL.');
});

module.exports = conexion;
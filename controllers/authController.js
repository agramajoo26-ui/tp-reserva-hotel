const conexion = require('../db/index');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. REGISTRO (POST /api/auth/register)
const registrar = async (req, res) => {
    const { nombre, email, password } = req.body;
    try {
        // Encriptamos la contraseña (hash)
        const salt = await bcrypt.genSalt(10);
        const passwordHasheada = await bcrypt.hash(password, salt);

        const consulta = 'INSERT INTO usuarios (nombre, email, password) VALUES (?, ?, ?)';
        conexion.query(consulta, [nombre, email, passwordHasheada], (error, resultados) => {
            if (error) {
                return res.status(500).json({ mensaje: 'Error al registrar usuario (quizás el email ya existe)', error });
            }
            res.status(201).json({ mensaje: '¡Usuario registrado con éxito!' });
        });
    } catch (error) {
        res.status(500).json({ mensaje: 'Error en el servidor', error });
    }
};

// 2. LOGIN (POST /api/auth/login)
const login = (req, res) => {
    const { email, password } = req.body;
    
    const consulta = 'SELECT * FROM usuarios WHERE email = ?';
    conexion.query(consulta, [email], async (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: 'Error en el servidor', error });
        if (resultados.length === 0) return res.status(401).json({ mensaje: 'Credenciales inválidas' });

        const usuario = resultados[0];
        
        // Comparamos la contraseña encriptada
        const passwordValida = await bcrypt.compare(password, usuario.password);
        if (!passwordValida) return res.status(401).json({ mensaje: 'Credenciales inválidas' });

        // Si todo está bien, generamos el Token JWT (Flujo esperado punto 2 del PDF)
        const token = jwt.sign(
            { id: usuario.id, rol: usuario.rol }, 
            process.env.JWT_SECRET, 
            { expiresIn: '2h' } // El token dura 2 horas
        );

        res.json({ mensaje: 'Login exitoso', token });
    });
};

// 3. OBTENER USUARIOS (Solo para Admins)
const obtenerUsuarios = (req, res) => {
    // Verificamos que el token pertenezca a un admin
    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({ mensaje: 'Acceso denegado. Se requieren permisos de administrador.' });
    }

    conexion.query('SELECT id, nombre, email, rol FROM usuarios', (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: 'Error al obtener usuarios', error });
        res.json(resultados);
    });
};

module.exports = { registrar, login, obtenerUsuarios };
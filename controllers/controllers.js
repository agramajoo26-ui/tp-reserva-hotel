const conexion = require('../db/index');

// 1. Obtener habitaciones
const obtenerHabitaciones = (req, res) => {
    conexion.query('SELECT * FROM habitaciones', (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: 'Error al obtener habitaciones', error });
        res.json(resultados);
    });
};

// 2. Crear Reserva (Transacción)
const crearReserva = (req, res) => {
    const { habitacion_id, fecha_ingreso, fecha_salida } = req.body;
    const usuario_id = req.usuario.id;

    conexion.beginTransaction((err) => {
        if (err) return res.status(500).json({ mensaje: 'Error al iniciar transacción' });

        const consulta = 'INSERT INTO reservas (usuario_id, habitacion_id, fecha_ingreso, fecha_salida) VALUES (?, ?, ?, ?)';
        
        conexion.query(consulta, [usuario_id, habitacion_id, fecha_ingreso, fecha_salida], (error, resultados) => {
            if (error) {
                return conexion.rollback(() => {
                    res.status(500).json({ mensaje: 'Error al crear la reserva. Operación cancelada.', error });
                });
            }

            conexion.commit((err) => {
                if (err) {
                    return conexion.rollback(() => {
                        res.status(500).json({ mensaje: 'Error al confirmar la transacción' });
                    });
                }
                res.json({ mensaje: '¡Reserva creada exitosamente con Transacción!', id: resultados.insertId });
            });
        });
    });
};

// 3. Obtener TODAS las reservas (Solo Admin)
const obtenerTodasLasReservas = (req, res) => {
    // Si no es admin, lo rebotamos
    if (req.usuario.rol !== 'admin') return res.status(403).json({ mensaje: 'Acceso denegado' });
    
    const consulta = `
        SELECT r.id, u.nombre AS cliente, h.numero_habitacion, r.fecha_ingreso, r.fecha_salida, r.estado 
        FROM reservas r 
        JOIN usuarios u ON r.usuario_id = u.id 
        JOIN habitaciones h ON r.habitacion_id = h.id
        ORDER BY r.id DESC
    `;
    conexion.query(consulta, (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: 'Error en la base de datos al obtener reservas' });
        res.json(resultados);
    });
};

// 4. Crear nueva habitación (Solo Admin)
const crearHabitacion = (req, res) => {
    if (req.usuario.rol !== 'admin') return res.status(403).json({ mensaje: 'Acceso denegado' });
    
    const { numero_habitacion, tipo, precio } = req.body;
    const consulta = 'INSERT INTO habitaciones (numero_habitacion, tipo, precio) VALUES (?, ?, ?)';
    
    conexion.query(consulta, [numero_habitacion, tipo, precio], (error, resultados) => {
        if (error) return res.status(500).json({ mensaje: 'Error al crear habitación. ¿El número ya existe?' });
        res.json({ mensaje: '¡Habitación agregada con éxito al sistema!' });
    });
};

// Acá exportamos TODAS las funciones juntas para que no falle nada
module.exports = { obtenerHabitaciones, crearReserva, obtenerTodasLasReservas, crearHabitacion };
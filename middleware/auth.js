const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    // El cliente envía el token en el header: Authorization: Bearer <token>
    const tokenHeader = req.header('Authorization');
    if (!tokenHeader) return res.status(401).json({ mensaje: 'Acceso denegado. No se proporcionó un token.' });

    // Separamos la palabra "Bearer" del token en sí
    const token = tokenHeader.split(' ')[1]; 

    try {
        // Validamos la firma del token
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = verificado; // Guardamos los datos del usuario en la request
        next(); // ¡Todo en orden! Lo dejamos pasar a la siguiente función
    } catch (error) {
        res.status(400).json({ mensaje: 'Token no válido o expirado.' });
    }
};

module.exports = verificarToken;
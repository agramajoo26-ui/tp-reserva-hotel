DROP DATABASE IF EXISTS reserva_hotel_db;
CREATE DATABASE reserva_hotel_db;
USE reserva_hotel_db;

-- 1. Tablas
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    rol VARCHAR(20) DEFAULT 'cliente'
);

CREATE TABLE habitaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_habitacion INT NOT NULL UNIQUE,
    tipo VARCHAR(50) NOT NULL,
    precio DECIMAL(10, 2) NOT NULL,
    disponible BOOLEAN DEFAULT TRUE
);

CREATE TABLE reservas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    habitacion_id INT NOT NULL,
    fecha_ingreso DATE NOT NULL,
    fecha_salida DATE NOT NULL,
    estado VARCHAR(20) DEFAULT 'activa',
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
    FOREIGN KEY (habitacion_id) REFERENCES habitaciones(id)
);

CREATE TABLE pagos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    reserva_id INT NOT NULL,
    monto DECIMAL(10, 2) NOT NULL,
    metodo_pago VARCHAR(50) NOT NULL,
    fecha_pago TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reserva_id) REFERENCES reservas(id)
);

-- 2. Inserts de ejemplo
INSERT INTO habitaciones (numero_habitacion, tipo, precio) VALUES 
(101, 'Simple', 15000.00),
(102, 'Doble', 25000.00),
(201, 'Suite', 45000.00);

-- 3. Trigger
DELIMITER //
CREATE TRIGGER trg_actualizar_disponibilidad
AFTER INSERT ON reservas
FOR EACH ROW
BEGIN
    UPDATE habitaciones SET disponible = FALSE WHERE id = NEW.habitacion_id;
END; //
DELIMITER ;

-- 4. Procedimiento Almacenado
DELIMITER //
CREATE PROCEDURE sp_cancelar_reserva(IN p_reserva_id INT)
BEGIN
    DECLARE v_habitacion_id INT;
    SELECT habitacion_id INTO v_habitacion_id FROM reservas WHERE id = p_reserva_id;
    UPDATE reservas SET estado = 'cancelada' WHERE id = p_reserva_id;
    UPDATE habitaciones SET disponible = TRUE WHERE id = v_habitacion_id;
END; //
DELIMITER ;
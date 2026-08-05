-- ======================================================================
-- ENTREGABLE 2: SCRIPT SQL DE CREACIÓN Y POBLACIÓN DE DATOS (SEED)
-- SISTEMA DE RESERVAS DE EVENTOS DEPORTIVOS (GOLPASS)
-- ======================================================================

CREATE DATABASE IF NOT EXISTS golpass_db;
USE golpass_db;

-- ----------------------------------------------------------------------
-- 1. ESTRUCTURAS DE TABLAS (DDL)
-- ----------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS rol (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL,
    descripcion VARCHAR(255),
    estado VARCHAR(20) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS cliente (
    id INT NOT NULL AUTO_INCREMENT,
    primer_nombre VARCHAR(50) NOT NULL,
    segundo_nombre VARCHAR(50),
    apellido VARCHAR(100) NOT NULL,
    cedula VARCHAR(20) NOT NULL UNIQUE,
    nacionalidad VARCHAR(50),
    direccion VARCHAR(255),
    telefono VARCHAR(20),
    correo_electronico VARCHAR(100) NOT NULL UNIQUE,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS usuario (
    id INT NOT NULL AUTO_INCREMENT,
    cliente_id INT NOT NULL,
    nombre_usuario VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    fecha_creacion DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    ultima_fecha_acceso DATETIME,
    estado VARCHAR(20) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (id),
    CONSTRAINT fk_usuario_cliente FOREIGN KEY (cliente_id) REFERENCES cliente(id)
);

CREATE TABLE IF NOT EXISTS usuario_rol (
    usuario_id INT NOT NULL,
    rol_id INT NOT NULL,
    PRIMARY KEY (usuario_id, rol_id),
    CONSTRAINT fk_usuariorol_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id),
    CONSTRAINT fk_usuariorol_rol FOREIGN KEY (rol_id) REFERENCES rol(id)
);

CREATE TABLE IF NOT EXISTS escenario (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    ubicacion VARCHAR(255),
    capacidad_total INT NOT NULL,
    distribucion_fisica TEXT,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS seccion (
    id INT NOT NULL AUTO_INCREMENT,
    escenario_id INT NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    tipo_seccion VARCHAR(50) NOT NULL,
    capacidad INT NOT NULL,
    numero_filas INT NOT NULL,
    cantidad_asientos_por_fila INT NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_seccion_escenario FOREIGN KEY (escenario_id) REFERENCES escenario(id)
);

CREATE TABLE IF NOT EXISTS fila (
    id INT NOT NULL AUTO_INCREMENT,
    seccion_id INT NOT NULL,
    nombre VARCHAR(10) NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_fila_seccion FOREIGN KEY (seccion_id) REFERENCES seccion(id)
);

CREATE TABLE IF NOT EXISTS asiento (
    id INT NOT NULL AUTO_INCREMENT,
    fila_id INT NOT NULL,
    numero INT NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'DISPONIBLE',
    PRIMARY KEY (id),
    CONSTRAINT fk_asiento_fila FOREIGN KEY (fila_id) REFERENCES fila(id)
);

CREATE TABLE IF NOT EXISTS partido (
    id INT NOT NULL AUTO_INCREMENT,
    escenario_id INT NOT NULL,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'PROGRAMADO',
    PRIMARY KEY (id),
    CONSTRAINT fk_partido_escenario FOREIGN KEY (escenario_id) REFERENCES escenario(id)
);

CREATE TABLE IF NOT EXISTS reserva (
    id INT NOT NULL AUTO_INCREMENT,
    cliente_id INT NOT NULL,
    partido_id INT NOT NULL,
    fecha_reserva DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) NOT NULL DEFAULT 'PENDIENTE',
    PRIMARY KEY (id),
    CONSTRAINT fk_reserva_cliente FOREIGN KEY (cliente_id) REFERENCES cliente(id),
    CONSTRAINT fk_reserva_partido FOREIGN KEY (partido_id) REFERENCES partido(id)
);

CREATE TABLE IF NOT EXISTS ticket (
    id INT NOT NULL AUTO_INCREMENT,
    reserva_id INT NOT NULL,
    asiento_id INT NOT NULL,
    codigo_qr VARCHAR(255) UNIQUE,
    estado VARCHAR(50) NOT NULL DEFAULT 'EMITIDO',
    PRIMARY KEY (id),
    CONSTRAINT fk_ticket_reserva FOREIGN KEY (reserva_id) REFERENCES reserva(id),
    CONSTRAINT fk_ticket_asiento FOREIGN KEY (asiento_id) REFERENCES asiento(id)
);

-- ----------------------------------------------------------------------
-- 2. POBLACIÓN DE DATOS DE EJEMPLO (DML - SEEDING)
-- ----------------------------------------------------------------------

-- POBLAR ROLES
INSERT INTO rol (nombre, descripcion) VALUES 
('ADMIN_ROLE', 'Administrador total del sistema'),
('USER_ROLE', 'Cliente o hincha registrado');

-- POBLAR CLIENTES
INSERT INTO cliente (primer_nombre, segundo_nombre, apellido, cedula, nacionalidad, direccion, telefono, correo_electronico) VALUES 
('Mateo', 'Sebastian', 'Bolaños', '1712345678', 'Ecuatoriana', 'Sangolqui, ESPE', '0991234567', 'mateo@golpass.com'),
('Juan', 'Carlos', 'Perez', '1723456789', 'Ecuatoriana', 'Quito Centro', '0987654321', 'juan.perez@hincha.com');

-- POBLAR USUARIOS (Passwords encriptados de ejemplo simulados)
INSERT INTO usuario (cliente_id, nombre_usuario, password) VALUES 
(1, 'mbolanos', '$2a$10$xyzSimulatedBcryptHash1234567890'), 
(2, 'jperez', '$2a$10$abcSimulatedBcryptHash0987654321');

-- ASIGNAR ROLES A USUARIOS (Mateo es Admin y User, Juan es solo User)
INSERT INTO usuario_rol (usuario_id, rol_id) VALUES 
(1, 1),
(1, 2),
(2, 2);

-- POBLAR ESCENARIOS (ESTADIOS)
INSERT INTO escenario (nombre, descripcion, ubicacion, capacidad_total) VALUES 
('Estadio Olimpico Atahualpa', 'El Coloso del Batan', 'Quito, Av. 6 de Diciembre', 35000),
('Estadio Rodrigo Paz Delgado', 'Estadio de Liga Deportiva Universitaria', 'Quito, Ponceano', 41000),
('Estadio George Capwell', 'La Caldera', 'Guayaquil, San Martin', 40000);

-- POBLAR SECCIONES (Ejemplo para el Atahualpa)
INSERT INTO seccion (escenario_id, nombre, descripcion, tipo_seccion, capacidad, numero_filas, cantidad_asientos_por_fila) VALUES 
(1, 'General Sur', 'Localidad Popular Sur', 'GENERAL', 500, 2, 5), 
(1, 'Palco Central', 'Localidad Vip Techada', 'PALCOS', 100, 1, 5);

-- POBLAR FILAS
INSERT INTO fila (seccion_id, nombre) VALUES 
(1, 'A'), (1, 'B'), -- 2 filas para General Sur
(2, 'A');          -- 1 fila para Palco Central

-- POBLAR ASIENTOS (5 asientos por fila como muestra representativa)
-- Fila 1 (General Sur - Fila A)
INSERT INTO asiento (fila_id, numero, estado) VALUES (1, 1, 'DISPONIBLE'), (1, 2, 'DISPONIBLE'), (1, 3, 'DISPONIBLE'), (1, 4, 'DISPONIBLE'), (1, 5, 'DISPONIBLE');
-- Fila 2 (General Sur - Fila B)
INSERT INTO asiento (fila_id, numero, estado) VALUES (2, 1, 'DISPONIBLE'), (2, 2, 'DISPONIBLE'), (2, 3, 'DISPONIBLE'), (2, 4, 'DISPONIBLE'), (2, 5, 'DISPONIBLE');
-- Fila 3 (Palco Central - Fila A)
INSERT INTO asiento (fila_id, numero, estado) VALUES (3, 1, 'DISPONIBLE'), (3, 2, 'DISPONIBLE'), (3, 3, 'DISPONIBLE'), (3, 4, 'DISPONIBLE'), (3, 5, 'DISPONIBLE');

-- POBLAR PARTIDOS (Cartelera)
INSERT INTO partido (escenario_id, nombre, descripcion, fecha, hora) VALUES 
(1, 'El Nacional vs Mushuc Runa', 'Fecha 10 - LigaPro Banco Pichincha', '2026-08-15', '16:00:00'),
(2, 'LDU vs Macara', 'Fecha 11 - LigaPro Banco Pichincha', '2026-08-20', '19:00:00'),
(3, 'Emelec vs Barcelona SC', 'Clasico del Astillero - Fecha 12', '2026-08-25', '17:30:00');

-- POBLAR UNA RESERVA DE EJEMPLO
INSERT INTO reserva (cliente_id, partido_id, estado) VALUES 
(2, 1, 'CONFIRMADA');

-- POBLAR UN TICKET PARA ESA RESERVA (Asignado al Asiento 3 del Palco Central)
INSERT INTO ticket (reserva_id, asiento_id, codigo_qr, estado) VALUES 
(1, 13, 'QR-GOLPASS-1723456789-PART1-AS13', 'EMITIDO');

-- ACTUALIZAR EL ESTADO DEL ASIENTO A RESERVADO
UPDATE asiento SET estado = 'RESERVADO' WHERE id = 13;

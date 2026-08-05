-- ======================================================================
-- SCRIPT SQL PARA INGENIERÍA INVERSA EN POWERDESIGNER
-- SISTEMA DE RESERVAS DE EVENTOS DEPORTIVOS (GOLPASS)
-- ======================================================================

-- 1. TABLA ROL
CREATE TABLE rol (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(50) NOT NULL,
    descripcion VARCHAR(255),
    estado VARCHAR(20) NOT NULL DEFAULT 'ACTIVO',
    PRIMARY KEY (id)
);

-- 2. TABLA CLIENTE
CREATE TABLE cliente (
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

-- 3. TABLA USUARIO
CREATE TABLE usuario (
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

-- 4. TABLA USUARIO_ROL (Relación Muchos a Muchos)
CREATE TABLE usuario_rol (
    usuario_id INT NOT NULL,
    rol_id INT NOT NULL,
    PRIMARY KEY (usuario_id, rol_id),
    CONSTRAINT fk_usuariorol_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id),
    CONSTRAINT fk_usuariorol_rol FOREIGN KEY (rol_id) REFERENCES rol(id)
);

-- 5. TABLA ESCENARIO (Estadio)
CREATE TABLE escenario (
    id INT NOT NULL AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    descripcion VARCHAR(255),
    ubicacion VARCHAR(255),
    capacidad_total INT NOT NULL,
    distribucion_fisica TEXT,
    PRIMARY KEY (id)
);

-- 6. TABLA SECCION (Localidad: General, Preferencia, etc.)
CREATE TABLE seccion (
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

-- 7. TABLA FILA
CREATE TABLE fila (
    id INT NOT NULL AUTO_INCREMENT,
    seccion_id INT NOT NULL,
    nombre VARCHAR(10) NOT NULL, -- Ej: A, B, C
    PRIMARY KEY (id),
    CONSTRAINT fk_fila_seccion FOREIGN KEY (seccion_id) REFERENCES seccion(id)
);

-- 8. TABLA ASIENTO
CREATE TABLE asiento (
    id INT NOT NULL AUTO_INCREMENT,
    fila_id INT NOT NULL,
    numero INT NOT NULL,
    estado VARCHAR(50) NOT NULL DEFAULT 'DISPONIBLE',
    PRIMARY KEY (id),
    CONSTRAINT fk_asiento_fila FOREIGN KEY (fila_id) REFERENCES fila(id)
);

-- 9. TABLA PARTIDO
CREATE TABLE partido (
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

-- 10. TABLA RESERVA
CREATE TABLE reserva (
    id INT NOT NULL AUTO_INCREMENT,
    cliente_id INT NOT NULL,
    partido_id INT NOT NULL,
    fecha_reserva DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) NOT NULL DEFAULT 'PENDIENTE',
    PRIMARY KEY (id),
    CONSTRAINT fk_reserva_cliente FOREIGN KEY (cliente_id) REFERENCES cliente(id),
    CONSTRAINT fk_reserva_partido FOREIGN KEY (partido_id) REFERENCES partido(id)
);

-- 11. TABLA TICKET (Reserva de Asiento / e-Ticket)
CREATE TABLE ticket (
    id INT NOT NULL AUTO_INCREMENT,
    reserva_id INT NOT NULL,
    asiento_id INT NOT NULL,
    codigo_qr VARCHAR(255) UNIQUE,
    estado VARCHAR(50) NOT NULL DEFAULT 'EMITIDO',
    PRIMARY KEY (id),
    CONSTRAINT fk_ticket_reserva FOREIGN KEY (reserva_id) REFERENCES reserva(id),
    CONSTRAINT fk_ticket_asiento FOREIGN KEY (asiento_id) REFERENCES asiento(id)
);

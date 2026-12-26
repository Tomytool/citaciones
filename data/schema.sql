-- Esquema Relacional: Tipificaciones de Fiscalización de Transporte 2023
-- Compatible con PostgreSQL / MySQL / SQLite

CREATE TABLE regiones (
    id_region INT PRIMARY KEY,
    codigo_region VARCHAR(10),
    nombre_region VARCHAR(100) NOT NULL
);

CREATE TABLE comunas (
    id_comuna INT PRIMARY KEY,
    id_region INT NOT NULL,
    codigo_comuna VARCHAR(10),
    nombre_comuna VARCHAR(100) NOT NULL,
    FOREIGN KEY (id_region) REFERENCES regiones(id_region)
);

CREATE TABLE responsables (
    id_responsable INT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE tipos_fiscalizacion (
    id_tipo_fiscalizacion INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE modos_transporte (
    id_modo_transporte INT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE tipificaciones (
    id_tipificacion INT PRIMARY KEY,
    codigo INT NOT NULL,
    tipificacion TEXT NOT NULL,
    descripcion TEXT,
    descripcion_norma TEXT
);

CREATE TABLE infracciones_tipificacion (
    id INT PRIMARY KEY,
    id_tipificacion INT NOT NULL,
    id_responsable INT NOT NULL,
    id_modo_transporte INT NOT NULL,
    id_tipo_fiscalizacion INT NOT NULL,
    FOREIGN KEY (id_tipificacion) REFERENCES tipificaciones(id_tipificacion),
    FOREIGN KEY (id_responsable) REFERENCES responsables(id_responsable),
    FOREIGN KEY (id_modo_transporte) REFERENCES modos_transporte(id_modo_transporte),
    FOREIGN KEY (id_tipo_fiscalizacion) REFERENCES tipos_fiscalizacion(id_tipo_fiscalizacion)
);

-- Tabla transaccional para registrar fiscalizaciones en terreno (conecta Región y Comuna)
CREATE TABLE fiscalizaciones_registro (
    id_fiscalizacion INT PRIMARY KEY,
    fecha DATE NOT NULL,
    id_infraccion INT NOT NULL,
    id_comuna INT NOT NULL,
    patente VARCHAR(15),
    observaciones TEXT,
    FOREIGN KEY (id_infraccion) REFERENCES infracciones_tipificacion(id),
    FOREIGN KEY (id_comuna) REFERENCES comunas(id_comuna)
);

CREATE DATABASE catalogo_videojuegos;

USE catalogo_videojuegos;

CREATE TABLE videojuegos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(100) NOT NULL,
    genero VARCHAR(50),
    plataforma VARCHAR(50),
    precio DECIMAL(10,2),
    fecha_lanzamiento DATE,
    descripcion TEXT
);

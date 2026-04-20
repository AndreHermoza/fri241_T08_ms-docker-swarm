CREATE DATABASE IF NOT EXISTS usuarios;
USE usuarios;

CREATE TABLE IF NOT EXISTS users (
                                     id INT AUTO_INCREMENT PRIMARY KEY,
                                     name VARCHAR(100) NOT NULL,
    last_names VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
    );

INSERT INTO users (name, last_names, email, password)
VALUES ('Andre', 'Hermoza', 'andrehermoza@icloud', 'chicharitofreefire')
    ON DUPLICATE KEY UPDATE name=name;

-- Esto arregla el error de autenticación del driver R2DBC
ALTER USER 'root'@'%' IDENTIFIED WITH mysql_native_password BY 'root';
FLUSH PRIVILEGES;
CREATE DATABASE IF NOT EXISTS products_api CHARACTER SET utf8mb4;

USE products_api;

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, quantity, price) VALUES
    ('Бумага для принтера', 3, 9685),
    ('Шкаф книжный', 5, 13896),
    ('Канцелярский набор', 5, 14739);
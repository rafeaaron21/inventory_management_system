CREATE DATABASE IF NOT EXISTS Inventory_Management_System;

use Inventory_Management_System;

CREATE TABLE IF NOT EXISTS Users(
    id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
    user_name VARCHAR(20) UNIQUE NOT NULL,
    password VARCHAR(20) NOT NULL,
    email VARCHAR(30) UNIQUE NOT NULL,
    role VARCHAR(8) NOT NULL
);
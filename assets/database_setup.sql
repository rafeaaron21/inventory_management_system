CREATE DATABASE IF NOT EXISTS Inventory_Management_System;

use Inventory_Management_System;

CREATE TABLE IF NOT EXISTS Users(
    id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
    user_name VARCHAR(20) UNIQUE NOT NULL,
    password VARCHAR(20) NOT NULL,
    email VARCHAR(30) UNIQUE NOT NULL,
    role VARCHAR(8) NOT NULL
);

CREATE TABLE IF NOT EXISTS Inventory(
    item_id INT PRIMARY KEY NOT NULL UNIQUE AUTO_INCREMENT,
    item_name VARCHAR(30) NOT NULL,
    type VARCHAR(20) NOT NULL,
    date_added VARCHAR(30) NOT NULL,
    number_of_items INT NOT NULL,
    number_of_items_allocated INT NOT NULL
);

INSERT INTO Inventory VALUES(0, "Laptops", "Macbook", "25/01/2026", 30, 0);
INSERT INTO Inventory VALUES(0, "Notebooks", "Personal", "25/01/2026", 100, 10);
INSERT INTO Inventory VALUES(0, "Pens", "Nataraj", "25/01/2026", 100, 15);

CREATE TABLE IF NOT EXISTS Projects(
    project_id INT PRIMARY KEY NOT NULL UNIQUE AUTO_INCREMENT,
    project_name VARCHAR(30) NOT NULL,
    project_head VARCHAR(30) NOT NULL,
    start_date VARCHAR(30) NOT NULL,
    status VARCHAR(30) NOT NULL,
    completion_date VARCHAR(10) NOT NULL,

    CONSTRAINT fk_project_head
    FOREIGN KEY (project_head)
    REFERENCES Users(user_name)
);

INSERT INTO Projects VALUES(0, "JetRider", "rafeaaron21", "23/01/2026", "ongoing", "N/A");
INSERT INTO Projects VALUES(0, "Automatic car", "rafeaaron21", "13/01/2026", "pending", "N/A");
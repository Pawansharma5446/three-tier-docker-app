CREATE DATABASE IF NOT EXISTS mydb;

USE mydb;

CREATE TABLE test (
    id INT AUTO_INCREMENT PRIMARY KEY,
    message VARCHAR(255)
);

INSERT INTO test(message)
VALUES ('Hello From MySQL Database');
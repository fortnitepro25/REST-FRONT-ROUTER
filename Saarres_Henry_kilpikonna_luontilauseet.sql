CREATE DATABASE IF NOT EXISTS kilpikonnatietokanta;

USE kilpikonnatietokanta;

CREATE TABLE IF NOT EXISTS kilpikonna (
    numero INT NOT NULL,
    nimi VARCHAR(20) NOT NULL,
    painoKg INT NOT NULL,
    syntymavuosi INT NOT NULL,
    nopeus VARCHAR(21) NOT NULL,
    PRIMARY KEY (numero)
);

INSERT INTO kilpikonna (numero, nimi, painoKg, syntymavuosi, nopeus) VALUES
(1, 'Leonardo', 15, 2015, 'medium'),
(2, 'Donatello', 14, 2016, 'slow'),
(3, 'Raphael', 16, 2014, 'fast'),
(4, 'Michelangelo', 13, 2017, 'medium');

CREATE USER IF NOT EXISTS 'tarmo'@'localhost' IDENTIFIED BY 'WHS8pH1m';

GRANT ALL PRIVILEGES ON kilpikonnatietokanta.* TO 'tarmo'@'localhost';

FLUSH PRIVILEGES;
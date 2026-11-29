-- Arquivo de apoio, caso você queira criar tabelas como as aqui criadas para a API funcionar.
-- Você precisa executar os comandos no banco de dados para criar as tabelas,
-- ter este arquivo aqui não significa que a tabela em seu BD estará como abaixo!

/*
comandos para mysql server
*/

CREATE DATABASE sbtrkbase;
USE sbtrkbase;

CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    dt_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE manobra (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(60) NOT NULL UNIQUE,
    dificuldade VARCHAR(20) NOT NULL,
    pontos INT NOT NULL,
    CONSTRAINT chk_dificuldade CHECK (dificuldade IN ('Iniciante', 'Intermediário', 'Avançado')),
    CONSTRAINT chk_pontos CHECK (pontos IN (1, 2, 3))
);

CREATE TABLE manobra_usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(60) NOT NULL,
    acertada VARCHAR(3) NOT NULL DEFAULT 'nao',
    dt_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dt_acerto DATETIME NULL,
    fk_usuario INT NOT NULL,
    fk_manobra INT NULL,
    CONSTRAINT chk_manobra_acertada CHECK (acertada IN ('sim', 'nao')),
    CONSTRAINT fk_manobra_usuario_usuario
        FOREIGN KEY (fk_usuario) REFERENCES usuario(id),
    CONSTRAINT fk_manobra_usuario_manobra
        FOREIGN KEY (fk_manobra) REFERENCES manobra(id)
);

CREATE TABLE meta_usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    descricao VARCHAR(200) NOT NULL,
    concluida VARCHAR(3) NOT NULL DEFAULT 'nao',
    dt_cadastro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    dt_conclusao DATETIME NULL,
    fk_usuario INT NOT NULL,
    CONSTRAINT chk_meta_concluida CHECK (concluida IN ('sim', 'nao')),
    CONSTRAINT fk_meta_usuario_usuario
        FOREIGN KEY (fk_usuario) REFERENCES usuario(id)
);

INSERT INTO manobra (nome, dificuldade, pontos) VALUES
    ('Remada e Equilíbrio', 'Iniciante', 1),
    ('Ollie', 'Iniciante', 1),
    ('Manual', 'Iniciante', 1),
    ('Drop-in', 'Iniciante', 1),
    ('Shove-it', 'Intermediário', 2),
    ('Kickflip', 'Intermediário', 2),
    ('Heelflip', 'Intermediário', 2),
    ('50-50', 'Intermediário', 2),
    ('Boardslide', 'Intermediário', 2),
    ('Tre Flip', 'Avançado', 3),
    ('Hardflip', 'Avançado', 3),
    ('Impossible', 'Avançado', 3);

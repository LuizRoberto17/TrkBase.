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
	nome VARCHAR(50),
	email VARCHAR(50) UNIQUE,
	senha VARCHAR(50)
);

/* acertada: 0 = treinando, 1 = acertada */
CREATE TABLE manobra_usuario (
	id INT PRIMARY KEY AUTO_INCREMENT,
	nome VARCHAR(50),
	acertada TINYINT DEFAULT 0,
	fk_usuario INT,
	FOREIGN KEY (fk_usuario) REFERENCES usuario(id)
);

/* concluida: 0 = em andamento, 1 = concluída */
CREATE TABLE meta_usuario (
	id INT PRIMARY KEY AUTO_INCREMENT,
	descricao VARCHAR(100),
	concluida TINYINT DEFAULT 0,
	fk_usuario INT,
	FOREIGN KEY (fk_usuario) REFERENCES usuario(id)
);

/* Usuário que a API usa para falar com o banco (rode logado como root).
   Troque TROQUE_ESTA_SENHA pela senha que vai no DB_PASSWORD do .env.dev */
CREATE USER 'usuario_sbtrkbase'@'localhost' IDENTIFIED BY 'TROQUE_ESTA_SENHA';

GRANT SELECT, INSERT, UPDATE ON sbtrkbase.* TO 'usuario_sbtrkbase'@'localhost';

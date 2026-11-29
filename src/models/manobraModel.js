let database = require("../database/config");

function listar(idUsuario) {
    console.log("ACESSEI O MANOBRA MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listar(): ", idUsuario);
    let instrucaoSql = `
        SELECT id, nome, acertada FROM manobra_usuario WHERE fk_usuario = ${idUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function cadastrar(nome, idUsuario) {
    console.log("ACESSEI O MANOBRA MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar():", nome, idUsuario);
    let instrucaoSql = `
        INSERT INTO manobra_usuario (nome, acertada, fk_usuario) VALUES ('${nome}', 'nao', ${idUsuario});
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function acertar(id, idUsuario, acertada) {
    console.log("ACESSEI O MANOBRA MODEL -> function acertar():", id, idUsuario, acertada);
    let status = acertada === "sim" ? "sim" : "nao";
    let instrucaoSql = `
        UPDATE manobra_usuario SET acertada = '${status}' WHERE id = ${id} AND fk_usuario = ${idUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function remover(id, idUsuario) {
    console.log("ACESSEI O MANOBRA MODEL -> function remover():", id, idUsuario);
    let instrucaoSql = `
        DELETE FROM manobra_usuario WHERE id = ${id} AND fk_usuario = ${idUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    listar,
    cadastrar,
    acertar,
    remover
};
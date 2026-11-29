let database = require("../database/config");

function listar(idUsuario) {
    console.log("ACESSEI O META MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function listar(): ", idUsuario);
    let instrucaoSql = `
        SELECT id, descricao, concluida FROM meta_usuario WHERE fk_usuario = ${idUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function cadastrar(descricao, idUsuario) {
    console.log("ACESSEI O META MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function cadastrar():", descricao, idUsuario);
    let instrucaoSql = `
        INSERT INTO meta_usuario (descricao, concluida, fk_usuario) VALUES ('${descricao}', 'nao', ${idUsuario});
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

function concluir(id, idUsuario) {
    console.log("ACESSEI O META MODEL \n \n\t\t >> Se aqui der erro de 'Error: connect ECONNREFUSED',\n \t\t >> verifique suas credenciais de acesso ao banco\n \t\t >> e se o servidor de seu BD está rodando corretamente. \n\n function concluir():", id, idUsuario);
    let instrucaoSql = `
        UPDATE meta_usuario SET concluida = 'sim' WHERE id = ${id} AND fk_usuario = ${idUsuario};
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql);
}

module.exports = {
    listar,
    cadastrar,
    concluir
};
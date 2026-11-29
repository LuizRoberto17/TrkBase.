let metaModel = require("../models/metaModel");

function listar(req, res) {
    // Recupera o id do usuário que veio na URL
    let idUsuario = req.params.idUsuario;

    metaModel.listar(idUsuario)
        .then(
            function (resultado) {
                res.status(200).json(resultado);
            }
        ).catch(
            function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao buscar as metas! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            }
        );
}

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo painel.html
    let descricao = req.body.descricaoServer;
    let idUsuario = req.body.idUsuarioServer;

    // Faça as validações dos valores
    if (descricao == undefined) {
        res.status(400).send("A descrição da meta está undefined!");
    } else if (idUsuario == undefined) {
        res.status(400).send("O id do usuário está undefined!");
    } else {

        // Passe os valores como parâmetro e vá para o arquivo metaModel.js
        metaModel.cadastrar(descricao, idUsuario)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao cadastrar a meta! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

function concluir(req, res) {
    let id = req.body.idServer;
    let idUsuario = req.body.idUsuarioServer;

    if (id == undefined) {
        res.status(400).send("O id da meta está undefined!");
    } else if (idUsuario == undefined) {
        res.status(400).send("O id do usuário está undefined!");
    } else {

        metaModel.concluir(id, idUsuario)
            .then(
                function (resultado) {
                    res.json(resultado);
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log(
                        "\nHouve um erro ao concluir a meta! Erro: ",
                        erro.sqlMessage
                    );
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }
}

module.exports = {
    listar,
    cadastrar,
    concluir
}

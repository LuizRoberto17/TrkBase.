let manobraModel = require("../models/manobraModel");

function listar(req, res) {
    let idUsuario = req.params.idUsuario;

    manobraModel.listar(idUsuario)
        .then(function (resultado) {
            res.status(200).json(resultado);
        }).catch(function (erro) {
            console.log(erro);
            console.log("\nHouve um erro ao buscar as manobras! Erro: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

function cadastrar(req, res) {
    let nome = req.body.nomeServer;
    let idUsuario = req.body.idUsuarioServer;

    if (nome == undefined) {
        res.status(400).send("O nome da manobra está undefined!");
    } else if (idUsuario == undefined) {
        res.status(400).send("O id do usuário está undefined!");
    } else {
        manobraModel.cadastrar(nome, idUsuario)
            .then(function (resultado) {
                res.json(resultado);
            }).catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao cadastrar a manobra! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

function acertar(req, res) {
    let id = req.body.idServer;
    let idUsuario = req.body.idUsuarioServer;
    let acertada = req.body.acertadaServer;

    if (id == undefined) {
        res.status(400).send("O id da manobra está undefined!");
    } else if (idUsuario == undefined) {
        res.status(400).send("O id do usuário está undefined!");
    } else {
        manobraModel.acertar(id, idUsuario, acertada)
            .then(function (resultado) {
                res.json(resultado);
            }).catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao atualizar a manobra! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

function remover(req, res) {
    let id = req.body.idServer;
    let idUsuario = req.body.idUsuarioServer;

    if (id == undefined) {
        res.status(400).send("O id da manobra está undefined!");
    } else if (idUsuario == undefined) {
        res.status(400).send("O id do usuário está undefined!");
    } else {
        manobraModel.remover(id, idUsuario)
            .then(function (resultado) {
                res.json(resultado);
            }).catch(function (erro) {
                console.log(erro);
                console.log("\nHouve um erro ao remover a manobra! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

module.exports = {
    listar,
    cadastrar,
    acertar,
    remover
};
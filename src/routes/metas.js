let express = require("express");
let router = express.Router();

let metaController = require("../controllers/metaController");

// Recebendo os dados do html e direcionando para as funções de metaController.js
router.get("/listar/:idUsuario", function (req, res) {
    metaController.listar(req, res);
});

router.post("/cadastrar", function (req, res) {
    metaController.cadastrar(req, res);
});

router.post("/concluir", function (req, res) {
    metaController.concluir(req, res);
});

module.exports = router;

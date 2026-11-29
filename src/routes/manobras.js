let express = require("express");
let router = express.Router();

let manobraController = require("../controllers/manobraController");

// Recebendo os dados do html e direcionando para as funções de manobraController.js
router.get("/listar/:idUsuario", function (req, res) {
    manobraController.listar(req, res);
});

router.post("/cadastrar", function (req, res) {
    manobraController.cadastrar(req, res);
});

router.post("/acertar", function (req, res) {
    manobraController.acertar(req, res);
});

module.exports = router;

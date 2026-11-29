let express = require("express");
let router = express.Router();

// Quando abrir http://localhost:3333/ vai direto para a página inicial do site
router.get("/", function (req, res) {
    res.redirect("/Index-TrkBs.html");
});

module.exports = router;
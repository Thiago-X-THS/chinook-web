const express = require("express");

//Chama a função que está dentro do Controller
const { listTracks, getTrackById } = require("../controllers/tracks.controller");

const router = express.Router();

//Endpoint inicial, aqui definimos o /track
router.get("/tracks", listTracks);
router.get("/tracks/:id", getTrackById);

/*
    Aqui criamos um endpoint em um arquivo separado e definimos a mensagem,
    vamos exportar esse endpoint para ser acesso em APP onde o servidor roda.
*/

module.exports = router;
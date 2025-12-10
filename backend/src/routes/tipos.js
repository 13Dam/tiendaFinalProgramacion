const express = require("express");
const router = express.Router();
const { getTipos } = require("../controllers/tipoController");

//Ruta para obtener todos los tipos — GET /api/tipos
router.get('/', getTipos);

module.exports = router;
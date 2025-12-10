const express = require("express");
const router = express.Router();
const { getProductos, getProductoById, getProductosByTipo, createProducto, updateProducto, deleteProducto } = require("../controllers/productoController");

//Ruta para obtener todos los productos
router.get('/', getProductos);
//Ruta para obtener todos los productos por tipo
router.get("/tipo/:id", getProductosByTipo);
//obtener producto por id
router.get("/:id", getProductoById);
//crear producto
router.post("/", createProducto);
//actualizar producto
router.put("/:id", updateProducto);
//eliminar producto
router.delete("/:id", deleteProducto);

module.exports = router;
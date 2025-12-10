const db = require("../config/database");

// Obtener todos los productos
exports.getProductos = async (req, res) => {
  try {
    const query = `
      SELECT 
        productos.id,
        productos.nombre,
        productos.precio,
        tipos.id AS tipo_id,
        tipos.nombre AS tipo_nombre
      FROM productos
      INNER JOIN tipos ON productos.tipos_id = tipos.id
      ORDER BY productos.id ASC
    `;

    const [result] = await db.promise().query(query);
    res.status(200).json(result);
  } catch (error) {
    console.error("Error al obtener los productos:", error);
    res.status(500).json({ message: "Error al obtener los productos" });
  }
};

// Obtener todos los productos por tipo
exports.getProductosByTipo = async (req, res) => {
  try {
    const { id } = req.params; // id del tipo

    const query = `
      SELECT 
        productos.id,
        productos.nombre,
        productos.precio,
        tipos.id AS tipo_id,
        tipos.nombre AS tipo_nombre
      FROM productos
      INNER JOIN tipos ON productos.tipos_id = tipos.id
      WHERE tipos.id = ?
      ORDER BY productos.id ASC
    `;

    const [result] = await db.promise().query(query, [id]);

    res.status(200).json(result);

  } catch (error) {
    console.error("Error al obtener los productos por tipo:", error);
    res.status(500).json({ message: "Error al obtener los productos por tipo" });
  }
};

// Obtener producto por ID
exports.getProductoById = async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
      SELECT 
        productos.id,
        productos.nombre,
        productos.precio,
        tipos.id AS tipo_id,
        tipos.nombre AS tipo_nombre
      FROM productos
      INNER JOIN tipos ON productos.tipos_id = tipos.id
      WHERE productos.id = ?
    `;

    const [result] = await db.promise().query(query, [id]);

    if (result.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    res.status(200).json(result[0]);
  } catch (error) {
    console.error("Error al obtener el producto:", error);
    res.status(500).json({ message: "Error al obtener el producto" });
  }
};

// Crear un nuevo producto
exports.createProducto = async (req, res) => {
  try {
    const { nombre, precio, tipos_id } = req.body;

    // 1. nombre no vacío
    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ 
        message: "El nombre no puede estar vacío" 
      });
    }

    // 2. precio debe ser un número positivo
    if (precio === undefined || isNaN(precio) || Number(precio) <= 0) {
      return res.status(400).json({ 
        message: "El precio debe ser un número positivo" 
      });
    }

    // 3. tipos_id obligatorio
    if (!tipos_id) {
      return res.status(400).json({ 
        message: "tipos_id es obligatorio" 
      });
    }

    // 4. Verificar que el tipo exista
    const [tipoExiste] = await db
      .promise()
      .query("SELECT id FROM tipos WHERE id = ?", [tipos_id]);

    if (tipoExiste.length === 0) {
      return res.status(422).json({ 
        message: "El tipos_id enviado no existe" 
      });
    }

    // 5. Insertar producto
    const query = `
      INSERT INTO productos (nombre, precio, tipos_id)
      VALUES (?, ?, ?)
    `;

    const [result] = await db
      .promise()
      .query(query, [nombre, precio, tipos_id]);

    res.status(201).json({
      message: "Producto creado correctamente",
      id: result.insertId
    });

  } catch (error) {
    console.error("Error al crear el producto:", error);
    res.status(500).json({ message: "Error al crear el producto" });
  }
};

// Actualizar un producto
exports.updateProducto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, precio, tipos_id } = req.body;

    // 1. Verificar que el producto exista
    const [productoExiste] = await db
      .promise()
      .query("SELECT id FROM productos WHERE id = ?", [id]);

    if (productoExiste.length === 0) {
      return res.status(404).json({ 
        message: "Producto no encontrado" 
      });
    }

    // 2. nombre no vacío
    if (!nombre || nombre.trim() === "") {
      return res.status(400).json({ 
        message: "El nombre no puede estar vacío" 
      });
    }

    // 3. precio debe ser un número positivo
    if (precio === undefined || isNaN(precio) || Number(precio) <= 0) {
      return res.status(400).json({ 
        message: "El precio debe ser un número positivo" 
      });
    }

    // 4. tipos_id obligatorio
    if (!tipos_id) {
      return res.status(400).json({ 
        message: "tipos_id es obligatorio" 
      });
    }

    // 5. Verificar que el tipo exista
    const [tipoExiste] = await db
      .promise()
      .query("SELECT id FROM tipos WHERE id = ?", [tipos_id]);

    if (tipoExiste.length === 0) {
      return res.status(422).json({ 
        message: "El tipos_id enviado no existe" 
      });
    }

    // 6. Actualizar producto
    const query = `
      UPDATE productos
      SET nombre = ?, precio = ?, tipos_id = ?
      WHERE id = ?
    `;

    await db
      .promise()
      .query(query, [nombre, precio, tipos_id, id]);

    res.status(200).json({
      message: "Producto actualizado correctamente"
    });

  } catch (error) {
    console.error("Error al actualizar el producto:", error);
    res.status(500).json({ message: "Error al actualizar el producto" });
  }
};

// Eliminar un producto
exports.deleteProducto = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Verificar que el producto exista
    const [productoExiste] = await db
      .promise()
      .query("SELECT id FROM productos WHERE id = ?", [id]);

    if (productoExiste.length === 0) {
      return res.status(404).json({ 
        message: "Producto no encontrado" 
      });
    }

    // 2. Eliminar producto
    const query = `
      DELETE FROM productos
      WHERE id = ?
    `;

    await db
      .promise()
      .query(query, [id]);

    res.status(200).json({
      message: "Producto eliminado correctamente"
    });

  } catch (error) {
    console.error("Error al eliminar el producto:", error);
    res.status(500).json({ message: "Error al eliminar el producto" });
  }
};

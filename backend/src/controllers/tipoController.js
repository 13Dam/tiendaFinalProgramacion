const db = require("../config/database");

// Obtener todos los tipos
exports.getTipos = async (req, res) => {
  try {
    const query = `
      SELECT 
        id,
        nombre
      FROM tipos
      ORDER BY id ASC
    `;

    const [result] = await db.promise().query(query);
    res.status(200).json(result);

  } catch (error) {
    console.error("Error al obtener los tipos:", error);
    res.status(500).json({ message: "Error al obtener los tipos" });
  }
};

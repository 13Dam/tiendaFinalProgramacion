const API_PRODUCTOS = "http://localhost:3000/api/productos";
const API_TIPOS = "http://localhost:3000/api/tipos";

const form = document.getElementById("form-producto");
const inputNombre = document.getElementById("nombre");
const inputPrecio = document.getElementById("precio");
const selectTipos = document.getElementById("tipos_id");

const urlParams = new URLSearchParams(window.location.search);
const productoId = urlParams.get("id"); //si existe, se edita

document.addEventListener("DOMContentLoaded", () => {
  cargarTipos();

  if (productoId) {
    cargarProductoParaEdicion(productoId);
  }
});

// cargar tipos
async function cargarTipos() {
  try {
    const response = await axios.get(API_TIPOS);
    const tipos = response.data;

    selectTipos.innerHTML = `<option value="" disabled selected>Seleccionar tipo</option>`;

    tipos.forEach(tipo => {
      const option = document.createElement("option");
      option.value = tipo.id;
      option.textContent = tipo.nombre;
      selectTipos.appendChild(option);
    });

  } catch (error) {
    console.error("Error al cargar los tipos:", error);
    alert("Error al cargar los tipos");
  }
}
// Cargar producto para edición
async function cargarProductoParaEdicion(id) {
  try {
    const response = await axios.get(`${API_PRODUCTOS}/${id}`);
    const producto = response.data;

    inputNombre.value = producto.nombre;
    inputPrecio.value = producto.precio;
    selectTipos.value = producto.tipo_id;

  } catch (error) {
    console.error("Error al cargar producto:", error);
    alert("Error al cargar el producto");
  }
}

// CREAR PRODUCTO
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = inputNombre.value.trim();
  const precio = parseFloat(inputPrecio.value);
  const tipos_id = selectTipos.value;

  // validaciones front
  if (!nombre) {
    alert("El nombre no puede estar vacío");
    return;
  }

  if (isNaN(precio) || precio <= 0) {
    alert("El precio debe ser un número positivo");
    return;
  }

  if (!tipos_id) {
    alert("Debe seleccionar un tipo");
    return;
  }

  const nuevoProducto = {
    nombre,
    precio,
    tipos_id
  };

  try {
    if (productoId) {
      // EDITAR
      await axios.put(`${API_PRODUCTOS}/${productoId}`, nuevoProducto);
      alert("Producto actualizado correctamente");
    } else {
      // CREAR
      await axios.post(API_PRODUCTOS, nuevoProducto);
      alert("Producto creado correctamente");
    }

    window.location.href = "../../index.html";

  } catch (error) {
    console.error("Error al guardar producto:", error);

    if (error.response?.data?.message) {
      alert(error.response.data.message);
    } else {
      alert("Error al guardar producto");
    }
  }
});

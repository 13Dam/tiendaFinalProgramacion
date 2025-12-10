const API_URL = "http://localhost:3000/api/productos";
const API_TIPOS = "http://localhost:3000/api/tipos";
const buscarBtn = document.getElementById("buscar-btn");
const resetBtn = document.getElementById("reset-btn");
const inputNombre = document.getElementById("producto-descrip");

document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();
  cargarTipos();
});

const selectTipos = document.getElementById("tipo");
// Traer todos los tipos y cargarlos en el select
async function cargarTipos() {
  try {
    const response = await axios.get(API_TIPOS);
    const tipos = response.data;

    selectTipos.innerHTML = `<option value="">Filtrar por tipo</option>`;

    tipos.forEach(tipo => {
      const option = document.createElement("option");
      option.value = tipo.id;
      option.textContent = tipo.nombre;
      selectTipos.appendChild(option);
    });

  } catch (error) {
    console.error("Error al cargar tipos:", error);
    alert("Error al cargar los tipos");
  }
}

function renderizarTabla(productos) {
  tbody.innerHTML = "";

  productos.forEach(producto => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${producto.id}</td>
      <td>${producto.nombre}</td>
      <td>$${producto.precio}</td>
      <td>${producto.tipo_nombre}</td>
      <td>
        <button class="btn btn-warning btn-sm btn-editar" data-id="${producto.id}"><i class="bi bi-pencil"></i></button>
        <button class="btn btn-danger btn-sm btn-eliminar" data-id="${producto.id}"><i class="bi bi-trash"></i></button>
      </td>
    `;

    tbody.appendChild(tr);
  });
  //Activar botones luego de renderizar
  activarBotonesEditar();
  activarBotonesEliminar();
}
function activarBotonesEditar() {
  const editButtons = document.querySelectorAll(".btn-editar");

  editButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      const productoId = e.currentTarget.getAttribute("data-id");
      window.location.href = `src/pages/agregarProducto.html?id=${productoId}`;
    });
  });
}

function activarBotonesEliminar() {
  const deleteButtons = document.querySelectorAll(".btn-eliminar");

  deleteButtons.forEach(button => {
    button.addEventListener("click", async (e) => {
      const productoId = e.currentTarget.getAttribute("data-id");

      const confirmar = confirm("¿Seguro que querés eliminar este producto?");
      if (!confirmar) return;

      try {
        await axios.delete(`http://localhost:3000/api/productos/${productoId}`);
        alert("Producto eliminado correctamente");

        //Recargar tabla
        cargarProductos();

      } catch (error) {
        console.error("Error al eliminar producto:", error);
        alert("Error al eliminar el producto");
      }
    });
  });
}

const tbody = document.getElementById("producto-body");
// Traer todos los productos
async function cargarProductos() {
  try {
    const response = await axios.get(API_URL);
    renderizarTabla(response.data);
  } catch (error) {
    console.error("Error al cargar productos:", error);
    alert("Error al cargar los productos");
  }
}

async function filtrarProductos() {
  const tipoId = selectTipos.value; // tipo seleccionado
  const nombre = inputNombre.value.toLowerCase().trim(); // nombre escrito

  let productos = [];

  try {
    // 1 Si hay tipo - busca por rubro
    if (tipoId) {
      const response = await axios.get(`${API_URL}/tipo/${tipoId}`);
      productos = response.data;
    } 
    // 2 Si no hay tipo - trae todos
    else {
      const response = await axios.get(API_URL);
      productos = response.data;
    }

    // 3 Si hay texto - filtra por nombre
    if (nombre) {
      productos = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(nombre)
      );
    }

    // 4 Renderizar resultado final
    renderizarTabla(productos);

  } catch (error) {
    console.error("Error al filtrar productos:", error);
    alert("Error al filtrar productos");
  }
}

function resetearFiltros() {
  // Limpiar input
  inputNombre.value = "";

  // Resetear select
  selectTipos.value = "";

  // Volver a cargar todos los productos
  cargarProductos();
}

// Click en botón buscar
buscarBtn.addEventListener("click", filtrarProductos);
//click en resetear
resetBtn.addEventListener("click", resetearFiltros);

// Si cambia el tipo, también filtra
selectTipos.addEventListener("change", filtrarProductos);

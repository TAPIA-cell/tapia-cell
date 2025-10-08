// ======================
// VARIABLES
// ======================
// Cargar la lista de productos desde localStorage o iniciar como array vacío
let listaProductos = JSON.parse(localStorage.getItem("productos")) || [];

// Variable para almacenar la imagen en base64 temporalmente
let imagenBase64 = "";

// ======================
// MOSTRAR PRODUCTOS
// ======================
function mostrarProductosAdmin() {
  const tabla = document.getElementById("tablaProductos"); // Obtener tbody de la tabla
  tabla.innerHTML = ""; // Limpiar contenido previo

  // Recorrer la lista de productos y crear una fila por cada producto
  listaProductos.forEach((p, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td> <!-- ID del producto -->
      <td>${p.nombre}</td> <!-- Nombre del producto -->
      <td>$${p.precio}</td> <!-- Precio del producto -->
      <td><img src="${p.imagen}" width="50"></td> <!-- Imagen del producto -->
      <td>${p.descripcion}</td> <!-- Descripción del producto -->
      <td>
        <!-- Botones para editar y eliminar -->
        <button class="btn btn-warning btn-sm" onclick="editarProducto(${index})">✏️</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarProducto(${index})">🗑️</button>
      </td>
    `;
    tabla.appendChild(tr); // Agregar fila a la tabla
  });

  // Guardar la lista actualizada en localStorage
  localStorage.setItem("productos", JSON.stringify(listaProductos));
}

// ======================
// GUARDAR PRODUCTO
// ======================
document.getElementById("formProducto").addEventListener("submit", function (e) {
  e.preventDefault(); // Evitar recarga de página

  // Obtener valores del formulario
  const id = document.getElementById("productoId").value;
  const nombre = document.getElementById("nombre").value;
  const precio = parseInt(document.getElementById("precio").value);
  const descripcion = document.getElementById("descripcion").value;

  // Usar imagen cargada o una imagen por defecto
  const imagen = imagenBase64 || "../img/default.jpg";

  if (id) {
    // Editar producto existente
    const index = listaProductos.findIndex(p => p.id == id);
    listaProductos[index] = { id: parseInt(id), nombre, precio, imagen, descripcion };
  } else {
    // Crear un nuevo producto con ID automático
    const nuevoId = listaProductos.length > 0 ? Math.max(...listaProductos.map(p => p.id)) + 1 : 1;
    listaProductos.push({ id: nuevoId, nombre, precio, imagen, descripcion });
  }

  mostrarProductosAdmin(); // Refrescar tabla
  limpiarFormulario(); // Limpiar formulario
});

// ======================
// EDITAR PRODUCTO
// ======================
function editarProducto(index) {
  const p = listaProductos[index];
  document.getElementById("productoId").value = p.id;
  document.getElementById("nombre").value = p.nombre;
  document.getElementById("precio").value = p.precio;
  document.getElementById("descripcion").value = p.descripcion;

  imagenBase64 = p.imagen; // Cargar imagen actual
  document.getElementById("preview").innerHTML =
    `<img src="${p.imagen}" class="img-thumbnail" width="100">`; // Mostrar preview
}

// ======================
// ELIMINAR PRODUCTO
// ======================
function eliminarProducto(index) {
  if (confirm("¿Seguro que deseas eliminar este producto?")) {
    listaProductos.splice(index, 1); // Eliminar del array
    localStorage.setItem("productos", JSON.stringify(listaProductos)); // Guardar cambios
    mostrarProductosAdmin(); // Refrescar tabla
  }
}

// ======================
// LIMPIAR FORMULARIO
// ======================
function limpiarFormulario() {
  document.getElementById("formProducto").reset(); // Resetear campos
  document.getElementById("productoId").value = ""; // Limpiar ID oculto
  imagenBase64 = ""; // Limpiar imagen temporal
  document.getElementById("preview").innerHTML = ""; // Limpiar preview
}

// ======================
// DRAG & DROP IMAGEN
// ======================
function handleDragOver(e) {
  e.preventDefault(); // Evitar comportamiento por defecto
  e.currentTarget.classList.add("bg-secondary", "text-white"); // Cambiar estilo al arrastrar
}

function handleDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove("bg-secondary", "text-white"); // Quitar estilo
  const file = e.dataTransfer.files[0]; // Obtener archivo arrastrado
  if (file) leerArchivo(file); // Leer archivo
}

function handleFile(files) {
  const file = files[0]; // Obtener archivo seleccionado
  if (file) leerArchivo(file); // Leer archivo
}

function leerArchivo(file) {
  const reader = new FileReader(); // Crear FileReader para leer archivo
  reader.onload = function (e) {
    imagenBase64 = e.target.result; // Guardar imagen en base64
    document.getElementById("preview").innerHTML =
      `<img src="${imagenBase64}" class="img-thumbnail" width="100">`; // Mostrar preview
  };
  reader.readAsDataURL(file); // Leer archivo como data URL
}

// ======================
// INICIALIZAR
// ======================
window.onload = mostrarProductosAdmin; // Mostrar productos al cargar la página

window.onload = function () { 
  // Se ejecuta cuando la página termina de cargar

  // Obtener la lista de productos desde localStorage, o un array vacío si no existe
  const productos = JSON.parse(localStorage.getItem("productos")) || [];

  // Obtener la lista de usuarios desde localStorage, o un array vacío si no existe
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Obtener la lista de ventas desde localStorage, o un array vacío si no existe
  const ventas = JSON.parse(localStorage.getItem("ventas")) || [];

  // Actualiza el contenido del elemento con id "totalProductos" con la cantidad de productos
  document.getElementById("totalProductos").textContent = productos.length;

  // Actualiza el contenido del elemento con id "totalUsuarios" con la cantidad de usuarios
  document.getElementById("totalUsuarios").textContent = usuarios.length;

  // Actualiza el contenido del elemento con id "totalVentas" con la cantidad de ventas
  document.getElementById("totalVentas").textContent = ventas.length;
};

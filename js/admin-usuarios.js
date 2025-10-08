// Mostrar usuarios en tabla con campos editables
function mostrarUsuarios() {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const tabla = document.getElementById("tablaUsuarios");
  tabla.innerHTML = "";

  usuarios.forEach((u, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u.id}</td>
      <td><input type="text" class="form-control" value="${u.nombre}" id="nombre-${index}"></td>
      <td><input type="email" class="form-control" value="${u.email}" id="email-${index}"></td>
      <td>
        <select class="form-select" id="rol-${index}">
          <option value="Cliente" ${u.rol === "Cliente" ? "selected" : ""}>Cliente</option>
          <option value="Admin" ${u.rol === "Admin" ? "selected" : ""}>Admin</option>
        </select>
      </td>
      <td>
        <input type="text" class="form-control" 
          value="${u.rol === "Admin" ? u.password : "******"}" 
          id="pass-${index}" ${u.rol !== "Admin" ? "readonly" : ""}>
      </td>
      <td>
        <button class="btn btn-sm btn-success" onclick="guardarUsuario(${index})">💾 Guardar</button>
        <button class="btn btn-sm btn-danger" onclick="eliminarUsuario(${index})">🗑️ Eliminar</button>
      </td>
    `;
    tabla.appendChild(tr);
  });
}

// Guardar cambios de un usuario
function guardarUsuario(index) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  const nuevoNombre = document.getElementById(`nombre-${index}`).value;
  const nuevoEmail = document.getElementById(`email-${index}`).value;
  const nuevoRol = document.getElementById(`rol-${index}`).value;
  let nuevaPass = document.getElementById(`pass-${index}`).value;

  // Si no es admin y aparece ******, se mantiene la contraseña original
  if (nuevaPass === "******" && usuarios[index].rol !== "Admin") {
    nuevaPass = usuarios[index].password;
  }

  usuarios[index] = {
    ...usuarios[index],
    nombre: nuevoNombre,
    email: nuevoEmail,
    rol: nuevoRol,
    password: nuevaPass
  };

  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  mostrarUsuarios();
  alert("✅ Usuario actualizado correctamente.");
}

// Eliminar usuario
function eliminarUsuario(index) {
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  if (confirm("¿Seguro que deseas eliminar este usuario?")) {
    usuarios.splice(index, 1);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    mostrarUsuarios();
  }
}

// Inicio
document.addEventListener("DOMContentLoaded", mostrarUsuarios);

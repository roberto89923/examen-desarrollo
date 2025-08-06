// DOM
const form = document.getElementById("crud-from");  // o "crud-form" si corriges el id en el HTML
const nombreInput = document.getElementById("nombre");
const correoInput = document.getElementById("correo");
const edadInput = document.getElementById("edad");
const cursoInput = document.getElementById("Curso");
const seccionInput = document.getElementById("seccion");
const promedioInput = document.getElementById("promedio");
const tablaUsuarios = document.getElementById("tabla-usuarios");
const btnCancelar = document.getElementById("cancelar");

let idEditando = null;

// Mostrar alumnos en tabla
function mostrarAlumnos() {
  db.collection("alumnos").onSnapshot(snapshot => {
    tablaUsuarios.innerHTML = "";
    snapshot.forEach(doc => {
      const alumno = doc.data();
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${alumno.nombre}</td>
        <td>${alumno.correo}</td>
        <td>${alumno.edad}</td>
        <td>${alumno.Curso}</td>
        <td>${alumno.seccion}</td>
        <td>${alumno.promedio}</td>
        <td>
          <button onclick='editarAlumno("${doc.id}", ${JSON.stringify(alumno).replace(/"/g, "&quot;")})' 
                  style="background-color: blue; color: white; border: none; border-radius: 5px; padding: 5px;">
            <i class="fas fa-pen"> Editar</i>
          </button>
          <button onclick='eliminarAlumno("${doc.id}")' 
                  style="background-color: red; color: white; border: none; border-radius: 5px; padding: 5px; margin-left: 5px;">
            <i class="fas fa-trash"> Borrar</i>
          </button>
        </td>
      `;
      tablaUsuarios.appendChild(fila);
    });
  });
}
mostrarAlumnos();

// Guardar o actualizar alumno
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = nombreInput.value.trim();
  const correo = correoInput.value.trim();
  const edad = edadInput.value.trim();
  const Curso = cursoInput.value.trim();
  const seccion = seccionInput.value.trim();
  const promedio = promedioInput.value.trim();

  if (!nombre || !correo || !edad || !Curso || !seccion || !promedio) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  const datos = { nombre, correo, edad, Curso, seccion, promedio };

  try {
    if (idEditando) {
      await db.collection("alumnos").doc(idEditando).update(datos);
      idEditando = null;
      form.querySelector('button[type="submit"]').textContent = "Guardar";
    } else {
      await db.collection("alumnos").add(datos);
    }
    form.reset();
  } catch (error) {
    alert("Error al guardar: " + error.message);
  }
});

// Editar alumno
window.editarAlumno = (id, datos) => {
  idEditando = id;
  nombreInput.value = datos.nombre;
  correoInput.value = datos.correo;
  edadInput.value = datos.edad;
  cursoInput.value = datos.Curso;
  seccionInput.value = datos.seccion;
  promedioInput.value = datos.promedio;
  form.querySelector('button[type="submit"]').textContent = "Actualizar";
};

// Cancelar edición
btnCancelar.addEventListener("click", () => {
  idEditando = null;
  form.reset();
  form.querySelector('button[type="submit"]').textContent = "Guardar";
});

// Eliminar alumno
window.eliminarAlumno = async (id) => {
  if (confirm("¿Deseas eliminar este alumno?")) {
    try {
      await db.collection("alumnos").doc(id).delete();
      alert("Alumno eliminado correctamente.");
    } catch (error) {
      alert("Error al eliminar: " + error.message);
    }
  }
};

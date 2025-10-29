
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.textAlign = "center";
document.body.style.marginTop = "50px";

const titulo = document.createElement("h1");
titulo.textContent = "Registro de Estudiantes";
document.body.appendChild(titulo);

const estudiantes = [];

const formAgregar = document.createElement("div");
formAgregar.innerHTML = `
  <h3>Agregar Estudiante</h3>
  <input id="nombre" placeholder="Nombre"><br><br>
  <input id="edad" type="number" placeholder="Edad"><br><br>
  <input id="id" type="number" placeholder="Número de Identificación"><br><br>
  <button id="agregar">Agregar</button>
  <hr>
`;
document.body.appendChild(formAgregar);

const formBuscar = document.createElement("div");
formBuscar.innerHTML = `
  <h3>Buscar Estudiante</h3>
  <input id="buscarId" type="number" placeholder="Número de Identificación"><br><br>
  <button id="buscar">Buscar</button>
  <p id="resultado"></p>
`;
document.body.appendChild(formBuscar);

document.getElementById("agregar").onclick = () => {
  const nombre = document.getElementById("nombre").value.trim();
  const edad = parseInt(document.getElementById("edad").value);
  const id = parseInt(document.getElementById("id").value);

  if (!nombre || !edad || !id) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  estudiantes.push({ nombre, edad, id });
  alert("Estudiante agregado correctamente.");
  document.getElementById("nombre").value = "";
  document.getElementById("edad").value = "";
  document.getElementById("id").value = "";
};

document.getElementById("buscar").onclick = () => {
  const idBuscado = parseInt(document.getElementById("buscarId").value);
  const resultado = document.getElementById("resultado");

  const estudiante = estudiantes.find(e => e.id === idBuscado);

  if (estudiante) {
    resultado.textContent = `Nombre: ${estudiante.nombre}, Edad: ${estudiante.edad}, Número de Identificación: ${estudiante.id}`;
  } else {
    resultado.textContent = "Estudiante no encontrado.";
  }
};

const volver = document.createElement("button");
volver.textContent = "Volver al menú";
volver.style.display = "block";
volver.style.margin = "20px auto";
volver.onclick = () => (window.location.href = "index.html");
document.body.appendChild(volver);

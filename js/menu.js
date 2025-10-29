

document.body.innerHTML = "";


const contenedor = document.createElement("div");
contenedor.className = "contenedor";
document.body.appendChild(contenedor);


const titulo = document.createElement("h1");
titulo.textContent = "Guía Definitiva: HTML";
contenedor.appendChild(titulo);


const descripcion = document.createElement("p");
descripcion.textContent = "Seleccione un ejercicio para practicar las etiquetas solicitadas en clase.";
contenedor.appendChild(descripcion);


const subtitulo = document.createElement("h2");
subtitulo.textContent = "Ejercicios";
contenedor.appendChild(subtitulo);


const lista = document.createElement("ul");


const ejercicios = [
  {
    nombre: "Ejercicio #1",
    archivo: "ejercicio1.html",
    descripcion: "H1-H6, varios &lt;p&gt ,‹strong>, cem>. Tema: HTML como lenguaje de marcado (no programación)."
  },
  {
    nombre: "Ejercicio #3",
    archivo: "ejercicio3.html",
    descripcion: "Juego para adivinar un número aleatorio del 1 al 100."
  },
  {
    nombre: "Ejercicio #4",
    archivo: "ejercicio4.html",
    descripcion: "Sistema para registrar y buscar estudiantes por número de identificación."
  }
];


ejercicios.forEach(ej => {
  const item = document.createElement("li");

  const link = document.createElement("a");
  link.textContent = ej.nombre;
  link.href = ej.archivo;

  const texto = document.createElement("p");
  texto.innerHTML = ej.descripcion;

  item.appendChild(link);
  item.appendChild(texto);
  lista.appendChild(item);
});

contenedor.appendChild(lista);


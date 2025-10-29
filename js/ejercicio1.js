

const titulo = document.createElement("h1");
titulo.textContent = "HTML: Lenguaje de Contenido";
document.body.appendChild(titulo);

const parrafo1 = document.createElement("p");
parrafo1.textContent = "El HTML (HyperText Markup Language) es el lenguaje estándar para la creación de páginas web. Su función principal es estructurar y dar formato al contenido, permitiendo que los navegadores lo interpreten correctamente.";
document.body.appendChild(parrafo1);

const subtitulo = document.createElement("h2");
subtitulo.textContent = "No es un lenguaje de programación";
document.body.appendChild(subtitulo);

const parrafo2 = document.createElement("p");
parrafo2.textContent = "A menudo, los estudiantes confunden HTML con un lenguaje de programación. Sin embargo, HTML no permite ejecutar lógica, ni crear algoritmos, ni hacer operaciones matemáticas. Su objetivo es describir el contenido y cómo este se organiza en una página web.";
document.body.appendChild(parrafo2);

const subtitulo2 = document.createElement("h2");
subtitulo2.textContent = "El concepto de marcado";
document.body.appendChild(subtitulo2);

const parrafo3 = document.createElement("p");
parrafo3.textContent = "HTML funciona mediante etiquetas o tags que rodean el contenido y le otorgan significado. Por ejemplo, la etiqueta <p> indica que el texto es un párrafo, mientras que <h1> indica un encabezado principal.";
document.body.appendChild(parrafo3);

const subtitulo3 = document.createElement("h2");
subtitulo3.textContent = "Estructura básica";
document.body.appendChild(subtitulo3);

const parrafo4 = document.createElement("p");
parrafo4.textContent = "Una página HTML comienza con la declaración <!DOCTYPE html>, seguida por las secciones <head> y <body>. En el head se definen los metadatos, mientras que en el body se coloca el contenido visible.";
document.body.appendChild(parrafo4);

const subtitulo4 = document.createElement("h2");
subtitulo4.textContent = "El rol de HTML en la web";
document.body.appendChild(subtitulo4);

const parrafo5 = document.createElement("p");
parrafo5.textContent = "En el ecosistema web, HTML es el esqueleto. Luego se complementa con CSS para estilos y JavaScript para la lógica y la interactividad.";
document.body.appendChild(parrafo5);

const subtitulo5 = document.createElement("h2");
subtitulo5.textContent = "Conclusión";
document.body.appendChild(subtitulo5);

const parrafo6 = document.createElement("p");
parrafo6.textContent = "Aprender HTML es fundamental para cualquier estudiante de desarrollo web. Recordemos: HTML no es programación, sino un lenguaje de marcado que define la estructura del contenido en la web.";
document.body.appendChild(parrafo6);


const volver = document.createElement("a");
volver.href = "index.html"; 
volver.textContent = "← Volver al menú principal";
volver.style.display = "inline-block";
volver.style.marginTop = "40px";
volver.style.textDecoration = "none";
volver.style.color = "#2563eb";
volver.style.fontWeight = "bold";
volver.style.fontSize = "18px";

volver.addEventListener("mouseover", () => {
  volver.style.textDecoration = "underline";
});
volver.addEventListener("mouseout", () => {
  volver.style.textDecoration = "none";
});

document.body.appendChild(volver);

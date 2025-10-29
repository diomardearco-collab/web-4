
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.textAlign = "center";
document.body.style.marginTop = "100px";

const titulo = document.createElement("h1");
titulo.textContent = "Adivina el número (1 a 100)";
document.body.appendChild(titulo);

const input = document.createElement("input");
input.type = "number";
input.placeholder = "Escribe tu número";
document.body.appendChild(input);

const boton = document.createElement("button");
boton.textContent = "Adivinar";
boton.style.marginLeft = "10px";
document.body.appendChild(boton);

const mensaje = document.createElement("p");
document.body.appendChild(mensaje);

const numeroSecreto = Math.floor(Math.random() * 100) + 1;

boton.onclick = () => {
  const intento = Number(input.value);
  if (!intento) return (mensaje.textContent = "Por favor, ingresa un número válido.");

  if (intento === numeroSecreto) {
    mensaje.textContent = "🎉 ¡Correcto! El número era " + numeroSecreto;
  } else if (intento < numeroSecreto) {
    mensaje.textContent = "Más alto 🔼";
  } else {
    mensaje.textContent = "Más bajo 🔽";
  }
};

const volver = document.createElement("button");
volver.textContent = "Volver al menú";
volver.style.display = "block";
volver.style.margin = "20px auto";
volver.onclick = () => (window.location.href = "index.html");
document.body.appendChild(volver);

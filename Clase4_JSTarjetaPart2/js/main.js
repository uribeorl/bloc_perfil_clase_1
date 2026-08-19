const carrito = [
  { nombre: "laptop gamer", precio: 1200 },
  { nombre: "mouse optico", precio: 25 },
  { nombre: "teclado mecanico", precio: 80 },
];

Aviso("Mi primera funcion llamado");

let valor = 0;

let suma = Sumar(6, 7);

alert(suma);

function Aviso(cadena) {
  alert(cadena);
}
function Sumar(valor1, valor2) {
  let sumar = valor1 + valor2;
  return sumar;
}

let total = 0;

const listaHTML = document.getElementById("list-productos");

for (let i = 0; i < carrito.length; i++) {
  let item = document.createElement("li");
  item.textContent = `${carrito[i].nombre} - $${carrito[i].precio}`;
  listaHTML.appendChild(item);

  total = total + carrito[i].precio;
}

document.getElementById("total-precio").textContent =
  `total a pagar: $${total}`;

const mensaje = document.getElementById("mensaje-envio");

if (total >= 1000) {
  mensaje.textContent = "¡Felicidades tienes envio gratis de prioridad!";
  mensaje.className = "gratis";
} else {
  mensaje.textContent =
    "Añade mas productos para obtener envio gratis(minimi 1000)";
  mensaje.className = "alerta";
}

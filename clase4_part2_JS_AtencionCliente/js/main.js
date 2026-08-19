//Array iniciar con la fila de clientes ordenados por llegada
let filaEspera = [
  "Cliente #102",
  "Cliente #103",
  "Cliente #104",
  "Cliente #105",
  "Cliente #106",
];

const consolaHTML = document.getElementById("consola");
let renglonesHTML = "";

//Usamos While que se ejecutara mientras array tenga elemontos con la condicion de que la longitud sea mayor a 0
while (filaEspera.length > 0) {
  //.shiftg() es un metodo de java script que saca elementos del array
  console.log(filaEspera);
  let clienteAtendido = filaEspera.shift();
  console.log(filaEspera.length);

  //vamos a guardar el texto que mostraremos en la pagina
  renglonesHTML += `>> atendiendo con exito a: <strong>${clienteAtendido}</strong>.<br>`;
  renglonesHTML += `--- Quedan ${filaEspera.length} personas en espera.<br><br>`;
}

//Añadir un mensaje final
renglonesHTML += `<span style='color: #2ecc71'> ¡Fila Vacia! Todos los clientes han sido antendidos.</span>`;
consolaHTML.innerHTML = renglonesHTML;

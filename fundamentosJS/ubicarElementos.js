var parrafoNuevo = document.createElement("p");
var texto = document.createTextNode("Este es un nuevo párrafo creado con JavaScript");

parrafoNuevo.appendChild(texto);

parrafoNuevo.setAttribute("class", "texto");

// var contenedor = document.getElementsByClassName("contenedor")[0];

//seleccionar elemento padre de un elemento hijo

var primerParrafo = document.getElementsByClassName("texto")[0];

var padre = primerParrafo.parentNode;

padre.className = "contenedor";

// ubicar un elemento antes de otro elemento
var parrafos = document.getElementsByClassName("texto");

padre.insertBefore(parrafoNuevo, primerParrafo);



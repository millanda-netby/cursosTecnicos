// Crear nuevo elemento o nodo

// <p class="texto">Este es un nuevo párrafo creado con JavaScript</p>

// Creamos un nuevo párrafo
var nuevoParrafo = document.createElement("p");

// Creamos un nuevo texto para el párrafo
var nuevoTexto = document.createTextNode("Este es un nuevo párrafo creado con JavaScript");

// Agregamos el texto al párrafo
nuevoParrafo.appendChild(nuevoTexto);

// Agregar un nuevo atributo al párrafo
nuevoParrafo.setAttribute("class", "texto");

// seleccionamos el contenedor donde se agregará el nuevo párrafo
var contenedor = document.getElementsByClassName("contenedor")[0];

// Agregamos el nuevo párrafo al contenedor
contenedor.appendChild(nuevoParrafo);